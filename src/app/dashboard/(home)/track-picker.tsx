"use client";

import { ArrowRight, ChevronDown, Lock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { btn, size } from "@/components/ui";

export type PickerTrack = {
  id: "fast_track" | "main_track";
  name: string;
  count: number;
  price: string;
  blurb: string;
  lessons: { href: string; day: number; title: string; summary: string; dot: string }[];
};

const SHOW = 5;

/**
 * The path after the free lessons: one tab per track, every lesson listed with a lock (each opens a
 * preview of what it builds), and one button to unlock that track. Five lessons show at first so
 * the list stays short on a phone.
 */
export function TrackPicker({ tracks }: { tracks: PickerTrack[] }) {
  const [on, setOn] = useState(0);
  const [all, setAll] = useState(false);
  const t = tracks[on];
  const main = t.id === "main_track";
  const shown = all ? t.lessons : t.lessons.slice(0, SHOW);

  return (
    <div className="ink-block bg-card">
      <div role="tablist" aria-label="Tracks" className="grid grid-cols-2 border-b-2 border-edge">
        {tracks.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`tab-${x.id}`}
            aria-selected={i === on}
            aria-controls={`panel-${x.id}`}
            onClick={() => {
              setOn(i);
              setAll(false);
            }}
            className={"flex flex-col items-start gap-0.5 px-4 py-3 text-left transition-colors sm:px-5 " + (i === on ? (x.id === "main_track" ? "bg-hue-blue-wash" : "bg-brand-wash") : "bg-card hover:bg-wash") + (i === 0 ? " border-r-2 border-edge" : "")}
          >
            <span className="display text-[17px] leading-tight text-ink sm:text-[19px]">{x.name}</span>
            <span className="text-[12.5px] font-semibold text-muted">
              {x.count} lessons · {x.price}
            </span>
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} className="p-4 sm:p-5">
        <p className="text-[14.5px] leading-relaxed text-muted">{t.blurb}</p>
        <ol className="mt-4 space-y-2">
          {shown.map((l) => (
            <li key={l.day}>
              <Link href={l.href} className="group flex items-center gap-3 rounded-[12px] border border-line bg-paper p-3 transition-colors hover:border-edge hover:bg-card">
                <span className="relative grid size-9 shrink-0 place-items-center rounded-full border border-edge bg-card font-semibold text-[13px] text-ink">
                  {l.day}
                  <span className="absolute -bottom-1 -right-1 grid size-[18px] place-items-center rounded-full border border-edge bg-ink text-paper">
                    <Lock className="size-2.5" aria-hidden />
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-1.5">
                    <span className={`size-2 shrink-0 -translate-y-px rounded-full ${l.dot}`} aria-hidden />
                    <span className="text-[14.5px] font-bold leading-snug text-ink">{l.title}</span>
                  </span>
                  <span className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-muted">{l.summary}</span>
                </span>
                <span className="sr-only">(locked: tap to see what it builds)</span>
                <ArrowRight className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </li>
          ))}
        </ol>
        {t.lessons.length > SHOW && (
          <button type="button" onClick={() => setAll((a) => !a)} className={`${btn.ghost} ${size.sm} mt-2 w-full`} aria-expanded={all}>
            {all ? "Show fewer" : `Show all ${t.lessons.length} lessons`}
            <ChevronDown className={"size-4 transition-transform " + (all ? "rotate-180" : "")} aria-hidden />
          </button>
        )}
        <Link href={`/checkout/${t.id}`} className={`${main ? btn.accent : btn.primary} ${size.lg} mt-4 w-full`}>
          Unlock the {t.name} · {t.price} <ArrowRight className="size-4" aria-hidden />
        </Link>
        <p className="mt-2 text-center text-[12.5px] text-muted">Pay once, lifetime access. Your progress carries over.</p>
      </div>
    </div>
  );
}
