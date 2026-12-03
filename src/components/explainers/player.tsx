"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Rich } from "@/components/learn/rich";

/** Time on a step: enough to read its caption, then a beat to watch the drawing. */
const readMs = (text: string) => Math.min(8000, 2600 + text.length * 40);

/**
 * Plays an explainer's steps. The drawing (server-rendered SVG, passed as children) reacts to the
 * step classes set here: s-ge-N for every step reached, s-eq-N for the current one, xp-live while
 * it is playing on screen. Starts by itself the first time it scrolls into view, pauses off
 * screen, never autoplays under reduced motion, and stops for good once the learner steps by hand.
 */
export function ExplainerPlayer({ title, steps, children }: { title: string; steps: string[]; children: ReactNode }) {
  const n = steps.length;
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [live, setLive] = useState(false);
  const [said, setSaid] = useState("");
  const started = useRef(false);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        setLive(e.isIntersecting);
        if (e.isIntersecting && !started.current && !reduce) {
          started.current = true;
          setPlaying(true);
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The last step holds a little longer before the story starts again.
  const ms = readMs(steps[step]) + (step === n - 1 ? 2500 : 0);
  const running = playing && live;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setStep((s) => (s + 1) % n), ms);
    return () => window.clearTimeout(id);
  }, [running, step, ms, n]);

  // Stepping by hand stops autoplay for good. Back/next count from the latest step (fast taps add up).
  const go = (to: number | ((s: number) => number)) => {
    started.current = true;
    setPlaying(false);
    setStep((cur) => (((typeof to === "function" ? to(cur) : to) % n) + n) % n);
  };
  useEffect(() => {
    if (started.current && !playing) setSaid(`Step ${step + 1} of ${n}. ${steps[step].replace(/\*\*|`/g, "")}`);
  }, [step, playing, n, steps]);

  const cls = ["xp-stage", running ? "xp-live" : "", `s-eq-${step}`, ...Array.from({ length: step + 1 }, (_, i) => `s-ge-${i}`)].join(" ");
  const btn = "grid size-10 shrink-0 place-items-center rounded-full border-2 border-edge bg-card text-ink transition-colors hover:bg-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

  return (
    <figure className="my-8">
      <div className="ink-block overflow-hidden bg-card">
        <div ref={stage} className={cls}>
          {children}
        </div>
        <div className="xp-controls border-t-2 border-edge px-4 pb-4 pt-3.5 sm:px-5">
          {/* Every caption sits in the same grid cell, so the box is as tall as the longest and nothing jumps. */}
          <div className="grid" aria-hidden>
            {steps.map((s, i) => (
              <div key={i} className={"col-start-1 row-start-1 flex gap-3 " + (i === step ? "" : "invisible")}>
                <span className="display grid size-8 shrink-0 place-items-center rounded-full border-2 border-edge bg-brand text-[15px] text-ink">{i + 1}</span>
                <p className="text-[15px] leading-relaxed text-ink sm:text-[15.5px]">
                  <Rich text={s} />
                </p>
              </div>
            ))}
          </div>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-wash" aria-hidden>
            {running && <span key={`${step}-${ms}`} className="xp-bar block h-full bg-brand" style={{ "--ms": `${ms}ms` } as CSSProperties} />}
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <button type="button" className={btn} onClick={() => {
                started.current = true;
                setPlaying((p) => !p);
              }} aria-label={playing ? "Pause the explainer" : "Play the explainer"}>
              {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
            </button>
            <div className="flex flex-wrap items-center justify-center gap-0.5">
              {steps.map((_, i) => (
                <button key={i} type="button" onClick={() => go(i)} aria-label={`Step ${i + 1}`} aria-current={i === step ? "step" : undefined} className="grid h-6 min-w-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-brand">
                  <span className={"block h-2.5 rounded-full border border-edge transition-all " + (i === step ? "w-6 bg-brand" : i < step ? "w-2.5 bg-ink" : "w-2.5 bg-card")} />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" className={btn} onClick={() => go((s) => s - 1)} aria-label="Previous step">
                <ChevronLeft className="size-4" aria-hidden />
              </button>
              <button type="button" className={btn} onClick={() => go((s) => s + 1)} aria-label="Next step">
                <ChevronRight className="size-4" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-2.5 text-[13.5px] leading-relaxed text-muted">
        <span className="label mr-2 text-brand-text">Animated explainer</span>
        {title}
      </figcaption>
      {/* Screen readers get the whole explanation at once, and hear a step when it's chosen by hand. */}
      <ol className="sr-only">
        {steps.map((s, i) => (
          <li key={i}>
            <Rich text={s} />
          </li>
        ))}
      </ol>
      <p className="sr-only" aria-live="polite">
        {said}
      </p>
    </figure>
  );
}
