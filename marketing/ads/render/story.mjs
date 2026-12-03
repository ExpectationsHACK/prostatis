// Builds the Stynark story film (16:9) from ../../brand/stynark-story.html. Stages, in order:
//   node skill-ad.mjs voice          speaks every line (Windows voice) into brand/work/story/vo
//   node skill-ad.mjs plan           trims the lines, times each scene to its line, writes TIMINGS into the page
//   node skill-ad.mjs stills 1 5 9   preview frames into brand/stills/
//   node skill-ad.mjs render         silent video
//   node skill-ad.mjs mix            voice + ducked music + sound effects → brand/stynark-story.mp4 (+ music-only)
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import puppeteer from "puppeteer-core";
import { compose } from "./sales-music.mjs";
import { renderSfx } from "./sfx.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const FF = createRequire(import.meta.url)("@ffmpeg-installer/ffmpeg").path;
const BRAND = path.join(here, "..", "..", "brand");
const PAGE = path.join(BRAND, "stynark-story.html");
const WORK = path.join(BRAND, "work", "story");
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const FPS = 30;
for (const d of [WORK, `${WORK}/vo`, `${WORK}/trim`, path.join(BRAND, "stills")]) mkdirSync(d, { recursive: true });
const [, , stage, ...rest] = process.argv;
// "portrait" anywhere in the arguments renders the 9:16 cut (same voice and timings as the 16:9).
const TALL = rest.includes("portrait"), args = rest.filter((x) => x !== "portrait");
const VW = TALL ? 1080 : 1920, VH = TALL ? 1920 : 1080, CUT = TALL ? "-9x16" : "";

const wavSeconds = (file) => {
  const b = readFileSync(file);
  for (let off = 12; off < b.length; ) {
    const id = b.toString("ascii", off, off + 4), size = b.readUInt32LE(off + 4);
    if (id === "data") return size / b.readUInt32LE(28);
    off += 8 + size;
  }
  return 0;
};
async function open() {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars"] });
  const page = await browser.newPage();
  await page.setViewport({ width: VW, height: VH, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(PAGE).href + (TALL ? "#export-portrait" : "#export"), { waitUntil: "networkidle0" });
  await page.evaluate(async () => {
    for (const f of ['600 80px "Archivo"', '500 40px "Geist"', '600 40px "Geist"', '500 30px "Geist Mono"']) await document.fonts.load(f);
    await document.fonts.ready;
  });
  return { browser, page };
}
const shot = (page, t) => page.evaluate((x) => window.__render(x), t).then(() => page.screenshot({ type: "jpeg", quality: 92, clip: { x: 0, y: 0, width: VW, height: VH } }));

if (stage === "voice") {
  const { browser, page } = await open();
  const beats = await page.evaluate(() => window.__beats());
  writeFileSync(`${WORK}/beats.json`, JSON.stringify(beats, null, 1));
  const lines = beats.filter((b) => b.vo).map((l) => ({ ...l, file: `b${String(l.i).padStart(2, "0")}.wav` }));
  await browser.close();
  writeFileSync(`${WORK}/lines.json`, JSON.stringify(lines, null, 1));
  execFileSync("powershell", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", path.join(here, "voice-lines.ps1"), "-Lines", `${WORK}/lines.json`, "-Out", `${WORK}/vo`, "-Rate", "-4%"], { stdio: "inherit" });
}

if (stage === "plan") {
  const beatsIn = JSON.parse(readFileSync(`${WORK}/beats.json`, "utf8"));
  const lines = JSON.parse(readFileSync(`${WORK}/lines.json`, "utf8"));
  for (const l of lines) execFileSync(FF, ["-y", "-loglevel", "error", "-i", `${WORK}/vo/${l.file}`, "-af", "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,aresample=48000", "-ac", "1", `${WORK}/trim/${l.file}`]);
  // Narrated beats last as long as their line plus a breath (story pace, so a longer breath);
  // montage beats keep their fixed length.
  const LEAD = 0.25, BREATH = 0.7;
  let t = 0;
  const beats = [], voiceAt = [], used = [];
  beatsIn.forEach((b) => {
    let len = b.dur || 0, at = null;
    if (b.vo) {
      const l = lines.find((x) => x.i === b.i), d = wavSeconds(`${WORK}/trim/${l.file}`);
      len = Math.max(LEAD + d + BREATH + (b.hold || 0), 1.8);
      at = +(t + LEAD).toFixed(3); used.push({ file: l.file, at });
    }
    const s = +t.toFixed(3); t += len;
    beats.push([s, +t.toFixed(3)]); voiceAt.push(at);
  });
  const total = +t.toFixed(3);
  const html = readFileSync(PAGE, "utf8").replace(/\/\*TIMINGS\*\/[\s\S]*?\/\*END\*\//, `/*TIMINGS*/const TIMINGS = ${JSON.stringify({ beats, voiceAt, total })};/*END*/`);
  writeFileSync(PAGE, html);
  const inputs = used.flatMap((u) => ["-i", `${WORK}/trim/${u.file}`]);
  const fc = used.map((u, k) => { const ms = Math.round(u.at * 1000); return `[${k}:a]aresample=48000,adelay=${ms}|${ms},apad=whole_len=${Math.round(total * 48000)}[a${k}]`; }).join(";") +
    ";" + used.map((_, k) => `[a${k}]`).join("") + `amix=inputs=${used.length}:dropout_transition=0,volume=${used.length},atrim=0:${total},loudnorm=I=-16:TP=-1.5:LRA=7[out]`;
  execFileSync(FF, ["-y", "-loglevel", "error", ...inputs, "-filter_complex", fc, "-map", "[out]", "-ar", "48000", "-ac", "2", `${WORK}/voice.wav`]);
  console.log(`planned ${beats.length} beats, ${total.toFixed(1)}s`);
}

if (stage === "stills") {
  const { browser, page } = await open();
  for (const t of args.map(Number)) writeFileSync(path.join(BRAND, "stills", `story${CUT}-${t.toFixed(2)}.jpg`), await shot(page, t));
  await browser.close();
  console.log("stills written");
}

if (stage === "render") {
  const { browser, page } = await open();
  const dur = await page.evaluate(() => window.__dur());
  const out = `${WORK}/silent${CUT}.mp4`;
  const enc = spawn(FF, ["-y", "-f", "image2pipe", "-framerate", String(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out], { stdio: ["pipe", "ignore", "pipe"] });
  let err = ""; enc.stderr.on("data", (d) => (err += d));
  const frames = Math.round(dur * FPS);
  for (let f = 0; f < frames; f++) {
    const img = await shot(page, f / FPS);
    if (!enc.stdin.write(img)) await new Promise((r) => enc.stdin.once("drain", r));
    if (f % (FPS * 5) === 0) console.log(`${Math.round((f / frames) * 100)}%`);
  }
  enc.stdin.end();
  const code = await new Promise((r) => enc.on("close", r));
  writeFileSync(`${WORK}/meta${CUT}.json`, JSON.stringify({ dur, sfx: await page.evaluate(() => window.__sfx()), drop: await page.evaluate(() => window.__drop()) }));
  await browser.close();
  if (code !== 0) throw new Error(err.slice(-1500));
  console.log("rendered", out);
}

if (stage === "mix") {
  const { dur, sfx, drop } = JSON.parse(readFileSync(`${WORK}/meta${CUT}.json`, "utf8"));
  const music = `${WORK}/music.wav`, fxw = `${WORK}/sfx.wav`;
  // A soft keys bed: quiet through the story, the groove arrives on "Until now".
  compose(music, 5, dur + 0.2, drop, 30);
  renderSfx(fxw, sfx, dur + 0.2);
  const enc = ["-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-shortest", "-movflags", "+faststart"];
  const fade = `afade=t=out:st=${(dur - 1).toFixed(2)}:d=1`;
  execFileSync(FF, ["-y", "-loglevel", "error", "-i", `${WORK}/silent${CUT}.mp4`, "-i", music, "-i", `${WORK}/voice.wav`, "-i", fxw, "-filter_complex",
    "[2:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,asplit=2[vo][sc];[1:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,volume=0.34[m];[m][sc]sidechaincompress=threshold=0.02:ratio=6:attack=15:release=350[md];" +
    `[3:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,volume=0.45[fx];[md][vo][fx]amix=inputs=3:duration=first:dropout_transition=0,volume=3,${fade},loudnorm=I=-14:TP=-1.5:LRA=9[a]`,
    "-map", "0:v", "-map", "[a]", ...enc, path.join(BRAND, `stynark-story${CUT}.mp4`)]);
  execFileSync(FF, ["-y", "-loglevel", "error", "-i", `${WORK}/silent${CUT}.mp4`, "-i", music, "-i", fxw, "-filter_complex",
    `[1:a]volume=0.6[m];[2:a]volume=0.6[s];[m][s]amix=inputs=2:duration=first:dropout_transition=0,volume=2,${fade},loudnorm=I=-15:TP=-1.5:LRA=9[a]`,
    "-map", "0:v", "-map", "[a]", ...enc, path.join(BRAND, `stynark-story${CUT}-music-only.mp4`)]);
  console.log("final", path.join(BRAND, `stynark-story${CUT}.mp4`));
}
