import type { CSSProperties, ReactNode } from "react";

/**
 * Drawing kit for the lesson explainers: technical objects (browser windows, servers, databases,
 * files, keys, packets) drawn in the site's style, an ink outline with a hard offset shadow, on a
 * fixed 480×320 canvas. Pure SVG, rendered on the server; the player only flips classes.
 *
 * Timing classes (see "Lesson explainers" in globals.css): pass them in `cls`. Anything that moves
 * or shows/hides is an inner <g> with no SVG transform attribute, positioned by an outer <g>.
 */
export const W = 480;
export const H = 320;

export const C = {
  ink: "#151515",
  paper: "#FAF8F4",
  card: "#FFFFFF",
  sunk: "#F3F0EA",
  wash: "#ECE7DE",
  line: "#E6E1D8",
  muted: "#5F5B53",
  faint: "#B9B3A8",
  brand: "#EB5E28",
  brandWash: "#FDE7DC",
  brandText: "#B8400F",
  blue: "#2F5BD3",
  blueWash: "#E8EEFC",
  green: "#16794A",
  greenWash: "#E3F5E9",
  purple: "#6B3FC4",
  purpleWash: "#EFE8FC",
  yellow: "#F2C230",
  yellowWash: "#FDF3D0",
  teal: "#0F766E",
  tealWash: "#DDF3F0",
  red: "#C2362B",
  redWash: "#FBE4E2",
};

/** Timing classes helper: f(2) → "xf xf-2 xf-up". */
export const f = (step: number, move: "up" | "down" | "l" | "r" | "pop" | "" = "up") => `xf xf-${step}${move ? ` xf-${move}` : ""}`;
export const u = (step: number) => `xu xu-${step}`;
export const o = (...steps: number[]) => `xo ${steps.map((s) => `xo-${s}`).join(" ")}`;
export const d = (step: number) => `xd xd-${step}`;
/** A loop that runs only at these steps (and only while playing on screen). */
export const r = (anim: "travel" | "pulse" | "blink" | "flow" | "spin" | "bob" | "scan", ...steps: number[]) => `xr ${steps.map((s) => `xr-${s}`).join(" ")} xa-${anim}`;
/** Style for a travelling element: how far it moves and how long one trip takes. */
export const trip = (dx: number, dy: number, t = 1.6, dl = 0) => ({ "--dx": `${dx}px`, "--dy": `${dy}px`, "--t": `${t}s`, "--dl": `${dl}s` }) as CSSProperties;

/** Places its children at (x, y). Never animated itself. */
export const At = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => <g transform={`translate(${x} ${y})`}>{children}</g>;
/** An animated wrapper: give it timing classes. */
export const A = ({ cls, children, style }: { cls: string; children: ReactNode; style?: CSSProperties }) => (
  <g className={cls} style={style}>
    {children}
  </g>
);

/** Text. `plain` uses the reading font; otherwise the code font (labels, addresses, tags). */
export function T({ x, y, children, size = 13, weight = 600, fill = C.ink, anchor = "start", plain = false, italic = false }: { x: number; y: number; children: ReactNode; size?: number; weight?: number; fill?: string; anchor?: "start" | "middle" | "end"; plain?: boolean; italic?: boolean }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor} className={plain ? "xt" : undefined} fontStyle={italic ? "italic" : undefined} dominantBaseline="middle">
      {children}
    </text>
  );
}

/** A card: ink outline and a hard offset shadow, like every card on the site. */
export function Card({ x, y, w, h, r = 10, fill = C.card, shadow = 4, sw = 2.5, children }: { x: number; y: number; w: number; h: number; r?: number; fill?: string; shadow?: number; sw?: number; children?: ReactNode }) {
  return (
    <g>
      {shadow > 0 && <rect x={x + shadow} y={y + shadow} width={w} height={h} rx={r} fill={C.ink} />}
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={C.ink} strokeWidth={sw} />
      {children}
    </g>
  );
}

/** A rounded label. Width follows the text (code font ≈ 0.6em a character). */
export function Pill({ x, y, text, fill = C.card, color = C.ink, size = 12, stroke = C.ink, anchor = "start", plain = false }: { x: number; y: number; text: string; fill?: string; color?: string; size?: number; stroke?: string; anchor?: "start" | "middle"; plain?: boolean }) {
  const w = text.length * size * (plain ? 0.56 : 0.62) + size * 1.4;
  const h = size * 1.9;
  const left = anchor === "middle" ? x - w / 2 : x;
  return (
    <g>
      <rect x={left} y={y - h / 2} width={w} height={h} rx={h / 2} fill={fill} stroke={stroke} strokeWidth={2} />
      <T x={left + w / 2} y={y + 0.5} size={size} fill={color} anchor="middle" plain={plain}>
        {text}
      </T>
    </g>
  );
}

/** A browser window: three dots and an address bar. Children draw the page (from y + 30). */
export function Browser({ x, y, w, h, url, children, lock = false }: { x: number; y: number; w: number; h: number; url?: ReactNode; children?: ReactNode; lock?: boolean }) {
  return (
    <Card x={x} y={y} w={w} h={h}>
      <rect x={x + 1.5} y={y + 1.5} width={w - 3} height={21} rx={8.5} fill={C.sunk} />
      <path d={`M${x + 1.25} ${y + 24} h${w - 2.5}`} stroke={C.ink} strokeWidth={2} />
      {[C.red, C.yellow, C.green].map((c, i) => (
        <circle key={c} cx={x + 12 + i * 10} cy={y + 12} r={3.4} fill={c} stroke={C.ink} strokeWidth={1.2} />
      ))}
      {url !== undefined && (
        <g>
          <rect x={x + 46} y={y + 5} width={w - 56} height={14} rx={7} fill={C.card} stroke={C.line} strokeWidth={1.2} />
          {lock && <Lock x={x + 54} y={y + 12} s={0.55} />}
          <g>{typeof url === "string" ? <T x={x + (lock ? 62 : 54)} y={y + 12.5} size={9.5} weight={500} fill={C.muted}>{url}</T> : url}</g>
        </g>
      )}
      {children}
    </Card>
  );
}

/** A phone outline. Children draw the screen (from x + 6, y + 14). */
export function Phone({ x, y, w = 92, h = 168, children, fill = C.card }: { x: number; y: number; w?: number; h?: number; children?: ReactNode; fill?: string }) {
  return (
    <Card x={x} y={y} w={w} h={h} r={14} fill={C.ink}>
      <rect x={x + 5} y={y + 10} width={w - 10} height={h - 18} rx={8} fill={fill} />
      <rect x={x + w / 2 - 12} y={y + 4} width={24} height={3} rx={1.5} fill="#444" />
      {children}
    </Card>
  );
}

/** A server: a rack of three units with status lights. */
export function Server({ x, y, label, sub, w = 78, lights = true }: { x: number; y: number; label?: string; sub?: string; w?: number; lights?: boolean }) {
  return (
    <g>
      <Card x={x} y={y} w={w} h={82} r={8} fill={C.sunk} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={x + 7} y={y + 8 + i * 24} width={w - 14} height={18} rx={4} fill={C.card} stroke={C.ink} strokeWidth={1.6} />
          <path d={`M${x + 14} ${y + 17 + i * 24} h${w - 44}`} stroke={C.faint} strokeWidth={2} strokeLinecap="round" />
          {lights && <circle cx={x + w - 16} cy={y + 17 + i * 24} r={3} fill={i === 1 ? C.brand : C.green} className={r("blink", 0, 1, 2, 3, 4, 5, 6)} style={{ animationDelay: `${i * 0.3}s` }} />}
        </g>
      ))}
      {label && <T x={x + w / 2} y={y + 98} size={12.5} anchor="middle">{label}</T>}
      {sub && <T x={x + w / 2} y={y + 113} size={10} weight={500} fill={C.muted} anchor="middle">{sub}</T>}
    </g>
  );
}

/** A database: the classic cylinder, with rows on its face. */
export function Db({ x, y, w = 84, h = 92, label, fill = C.card }: { x: number; y: number; w?: number; h?: number; label?: string; fill?: string }) {
  const ry = 11;
  return (
    <g>
      <path d={`M${x + 4} ${y + ry + 4} v${h - 2 * ry} a${w / 2} ${ry} 0 0 0 ${w} 0 v${-(h - 2 * ry)}`} fill={C.ink} />
      <path d={`M${x} ${y + ry} v${h - 2 * ry} a${w / 2} ${ry} 0 0 0 ${w} 0 v${-(h - 2 * ry)}`} fill={fill} stroke={C.ink} strokeWidth={2.5} />
      <ellipse cx={x + w / 2} cy={y + ry} rx={w / 2} ry={ry} fill={C.sunk} stroke={C.ink} strokeWidth={2.5} />
      {[0.42, 0.66].map((k) => (
        <path key={k} d={`M${x} ${y + h * k} a${w / 2} ${ry} 0 0 0 ${w} 0`} fill="none" stroke={C.ink} strokeWidth={1.6} />
      ))}
      {label && <T x={x + w / 2} y={y + h + 18} size={12.5} anchor="middle">{label}</T>}
    </g>
  );
}

/** A file: a page with a folded corner and a name. */
export function Doc({ x, y, name, fill = C.card, w = 44, h = 56, tag }: { x: number; y: number; name?: string; fill?: string; w?: number; h?: number; tag?: string }) {
  return (
    <g>
      <path d={`M${x + 3} ${y + 3} h${w - 12} l12 12 v${h - 12} h${-w} z`} fill={C.ink} />
      <path d={`M${x} ${y} h${w - 12} l12 12 v${h - 12} h${-w} z`} fill={fill} stroke={C.ink} strokeWidth={2.2} strokeLinejoin="round" />
      <path d={`M${x + w - 12} ${y} v12 h12`} fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinejoin="round" />
      {tag ? <T x={x + w / 2} y={y + h / 2 + 4} size={11} anchor="middle" fill={C.brandText}>{tag}</T> : [0, 1, 2].map((i) => <path key={i} d={`M${x + 8} ${y + 22 + i * 9} h${w - 16 - (i === 2 ? 10 : 0)}`} stroke={C.faint} strokeWidth={2.5} strokeLinecap="round" />)}
      {name && <T x={x + w / 2} y={y + h + 13} size={10.5} anchor="middle">{name}</T>}
    </g>
  );
}

/** A folder with a tab. */
export function Folder({ x, y, w = 96, h = 70, name, fill = C.yellowWash }: { x: number; y: number; w?: number; h?: number; name?: string; fill?: string }) {
  return (
    <g>
      <path d={`M${x + 4} ${y + 12} v${h - 8} h${w} v${-(h - 22)} h${-(w - 40)} l-8 -10 h-24 z`} fill={C.ink} />
      <path d={`M${x} ${y + 8} v${h - 8} h${w} v${-(h - 22)} h${-(w - 40)} l-8 -10 h-24 z`} fill={fill} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
      {name && <T x={x + w / 2} y={y + h + 14} size={11} anchor="middle">{name}</T>}
    </g>
  );
}

/** A padlock (HTTPS, secrets). `s` scales it; drawn centred on (x, y). */
export function Lock({ x, y, s = 1, fill = C.yellow }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-6 -2 v-5 a6 6 0 0 1 12 0 v5" fill="none" stroke={C.ink} strokeWidth={2.6} />
      <rect x={-9} y={-3} width={18} height={14} rx={3} fill={fill} stroke={C.ink} strokeWidth={2.4} />
      <circle cx={0} cy={3.5} r={1.8} fill={C.ink} />
    </g>
  );
}

/** A key (access keys, secret keys, signed-in IDs). Drawn from its ring at (x, y). */
export function Key({ x, y, s = 1, fill = C.yellow }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M8 0 h22 v5 h-4 v4 h-4 v-4 h-4 v4 h-4 v-4 h-6 z" fill={fill} stroke={C.ink} strokeWidth={2.2} strokeLinejoin="round" />
      <circle cx={0} cy={2} r={9} fill={fill} stroke={C.ink} strokeWidth={2.4} />
      <circle cx={-2} cy={2} r={3} fill={C.card} stroke={C.ink} strokeWidth={1.8} />
    </g>
  );
}

/** A tick in a green circle, or a cross in a red one. */
export const Ok = ({ x, y, rr = 11 }: { x: number; y: number; rr?: number }) => (
  <g>
    <circle cx={x} cy={y} r={rr} fill={C.green} stroke={C.ink} strokeWidth={2} />
    <path d={`M${x - rr * 0.45} ${y + 0.5} l${rr * 0.32} ${rr * 0.34} l${rr * 0.62} ${-rr * 0.7}`} fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
export const No = ({ x, y, rr = 11 }: { x: number; y: number; rr?: number }) => (
  <g>
    <circle cx={x} cy={y} r={rr} fill={C.red} stroke={C.ink} strokeWidth={2} />
    <path d={`M${x - rr * 0.38} ${y - rr * 0.38} l${rr * 0.76} ${rr * 0.76} M${x + rr * 0.38} ${y - rr * 0.38} l${-rr * 0.76} ${rr * 0.76}`} stroke="#fff" strokeWidth={2.6} strokeLinecap="round" />
  </g>
);

/** A person, for customers and business owners. */
export function Person({ x, y, fill = C.brandWash, name, s = 1 }: { x: number; y: number; fill?: string; name?: string; s?: number }) {
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M-17 26 a17 15 0 0 1 34 0 z" fill={fill} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <circle cx={0} cy={-1} r={11} fill={fill} stroke={C.ink} strokeWidth={2.4} />
      </g>
      {name && <T x={x} y={y + 40 * s} size={11.5} anchor="middle">{name}</T>}
    </g>
  );
}

/** An envelope. */
export function Envelope({ x, y, w = 40, fill = C.card }: { x: number; y: number; w?: number; fill?: string }) {
  const h = w * 0.68;
  return (
    <g>
      <rect x={x + 3} y={y + 3} width={w} height={h} rx={4} fill={C.ink} />
      <rect x={x} y={y} width={w} height={h} rx={4} fill={fill} stroke={C.ink} strokeWidth={2.2} />
      <path d={`M${x + 2} ${y + 3} L${x + w / 2} ${y + h * 0.58} L${x + w - 2} ${y + 3}`} fill="none" stroke={C.ink} strokeWidth={2} strokeLinejoin="round" />
    </g>
  );
}

/** A gear (a process running). Centred on (x, y); give the inner group a spin loop. */
export function Gear({ x, y, rr = 14, fill = C.card, cls = "" }: { x: number; y: number; rr?: number; fill?: string; cls?: string }) {
  const teeth = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return <rect key={i} x={-3.5} y={-rr - 5} width={7} height={8} rx={1.5} fill={fill} stroke={C.ink} strokeWidth={1.8} transform={`rotate(${(a * 180) / Math.PI})`} />;
  });
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={cls}>
        {teeth}
        <circle r={rr} fill={fill} stroke={C.ink} strokeWidth={2.2} />
        <circle r={rr * 0.38} fill={C.paper} stroke={C.ink} strokeWidth={2} />
      </g>
    </g>
  );
}

/** A robot head (crawlers, AI agents). Centred on (x, y). */
export function Bot({ x, y, fill = C.blueWash, s = 1 }: { x: number; y: number; fill?: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -22 v-7" stroke={C.ink} strokeWidth={2.4} />
      <circle cx={0} cy={-31} r={3.5} fill={C.brand} stroke={C.ink} strokeWidth={1.8} />
      <rect x={-20} y={-19} width={44} height={36} rx={10} fill={C.ink} />
      <rect x={-22} y={-22} width={44} height={36} rx={10} fill={fill} stroke={C.ink} strokeWidth={2.4} />
      <circle cx={-9} cy={-5} r={4} fill={C.ink} />
      <circle cx={9} cy={-5} r={4} fill={C.ink} />
      <path d="M-7 6 h14" stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
}

/** A connector with an arrowhead. Give `id` the scene's id so markers don't clash between explainers. */
export function Arrow({ d: path, id, cls = "", color = C.ink, w = 2.4, head = true, dash = false }: { d: string; id: string; cls?: string; color?: string; w?: number; head?: boolean; dash?: boolean }) {
  const line = <path d={path} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" markerEnd={head ? `url(#${id}-ah)` : undefined} className={cls} pathLength={cls.includes("xd") ? 1 : undefined} strokeDasharray={dash && !cls.includes("xd") ? "5 6" : undefined} />;
  // A line that draws itself at step N keeps its arrowhead hidden until then (a marker ignores the dash).
  const drawAt = cls.match(/\bxd-(\d)\b/)?.[1];
  return drawAt ? <g className={`xf xf-${drawAt}`}>{line}</g> : line;
}

/** A small data packet: a tag that carries a message along a connector. */
export function Packet({ text, fill = C.brand, color = C.card, size = 10.5 }: { text: string; fill?: string; color?: string; size?: number }) {
  const w = text.length * size * 0.62 + 14;
  return (
    <g>
      <rect x={-w / 2 + 2} y={-9} width={w} height={20} rx={6} fill={C.ink} />
      <rect x={-w / 2} y={-11} width={w} height={20} rx={6} fill={fill} stroke={C.ink} strokeWidth={1.8} />
      <T x={0} y={-0.5} size={size} fill={color} anchor="middle">{text}</T>
    </g>
  );
}

/** A highlight ring: a soft orange circle that pulses behind something important. */
export const Ring = ({ x, y, rr = 26, cls }: { x: number; y: number; rr?: number; cls: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className={cls}>
      <circle r={rr} fill="none" stroke={C.brand} strokeWidth={3} />
    </g>
  </g>
);

/** The whole scene: a 480×320 drawing on warm paper with a fine dot grid. */
export function Scene({ id, label, children, bg = C.paper }: { id: string; label: string; children: ReactNode; bg?: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id={`${id}-ah`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M1 1 L8 5 L1 9 z" fill={C.ink} />
        </marker>
        <pattern id={`${id}-dots`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill={C.line} />
        </pattern>
      </defs>
      <rect width={W} height={H} fill={bg} />
      <rect width={W} height={H} fill={`url(#${id}-dots)`} />
      {children}
    </svg>
  );
}
