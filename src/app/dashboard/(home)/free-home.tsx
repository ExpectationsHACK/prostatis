import { ArrowRight, Check, Clock, Gift, MessageCircle, PlayCircle } from "lucide-react";
import Link from "next/link";
import { LessonThumb } from "@/components/art/lesson-thumb";
import { Eyebrow } from "@/components/eyebrow";
import { btn, size } from "@/components/ui";
import { getLesson } from "@/content/lessons";
import { fastTrack, mainTrack } from "@/lib/curriculum";
import { freeCourse, FREE_SLUG, FREE_TOTAL } from "@/lib/free-course";
import { hueClass, pillarHue } from "@/lib/hues";
import { slugOf } from "@/lib/learning/access";
import { trackProgress, type LearnerState } from "@/lib/learning/engine";
import type { Currency } from "@/lib/pricing";
import { priceLabel } from "@/lib/pricing";
import { plans } from "@/lib/site";
import { TrackPicker, type PickerTrack } from "./track-picker";

const blurbs = {
  fast_track: "From beginner to building and selling websites: the full business site, stores, bookings and web apps, Google, your portfolio, and pricing and pitching.",
  main_track: "Everything in the Fast Track, plus full SEO, automations, AI agents on WhatsApp and websites, and a system for finding and winning clients.",
} as const;

/**
 * The dashboard of a free student (signed up, joined the community, not enrolled): progress through
 * the three free lessons with one clear next step, then both tracks' lessons, locked, with the way
 * to unlock each. Pure view: page.tsx loads the data.
 */
export function FreeHome({ name, state, currency, whatsapp }: { name: string; state: LearnerState; currency: Currency; whatsapp: string }) {
  const prog = trackProgress(freeCourse, state);
  const next = prog.next;
  const first = name.split(" ")[0];
  const allDone = prog.allDone;

  const picker: PickerTrack[] = [fastTrack, mainTrack].map((t) => ({
    id: t.id,
    name: t.name,
    count: t.modules.length,
    price: priceLabel(plans.find((p) => p.id === t.id)!, currency),
    blurb: blurbs[t.id],
    lessons: t.modules.map((m) => ({ href: `/learn/${slugOf(t)}/${m.day}`, day: m.day, title: m.title, summary: m.summary, dot: hueClass[pillarHue[m.pillar]].solid })),
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:py-8">
      {/* Where you are in the free lessons, and the one next step */}
      <section className="ink-block bg-night p-5 text-paper shadow-[4px_4px_0_var(--brand)]! sm:p-7">
        <p className="label inline-flex items-center gap-1.5 rounded-full bg-paper/10 px-2.5 py-1 text-paper/80">
          <Gift className="size-3.5" aria-hidden /> Free lessons
        </p>
        <h1 className="display mt-3 text-[28px] leading-[1.05] text-paper sm:text-[44px]">
          {allDone ? `Well done${first ? `, ${first}` : ""}` : prog.completed ? `Welcome back${first ? `, ${first}` : ""}` : `Welcome${first ? `, ${first}` : ""}`}
        </h1>
        <p className="mt-2 max-w-2xl text-[15.5px] leading-relaxed text-paper/75">
          {allDone
            ? "You built a business page, an AI assistant and a list of 10 businesses. Choose a track below to keep going."
            : `${FREE_TOTAL} short lessons, about 20 minutes each, on your phone or laptop: a page for a real business, your first AI assistant and a list of businesses to approach.`}
        </p>

        <div className="mt-5 max-w-md">
          <p className="flex items-baseline justify-between text-[14px] font-semibold text-paper">
            <span>
              {prog.completed} of {FREE_TOTAL} free lessons done
            </span>
            <span className="text-paper/60">{prog.pct}%</span>
          </p>
          <div className="mt-2 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${FREE_TOTAL}, minmax(0, 1fr))` }} aria-hidden>
            {prog.days.map((d) => (
              <span key={d.module.day} className={"h-2.5 rounded-full " + (d.status === "done" ? "bg-success" : d.module.day === next?.day ? "bg-brand" : "bg-paper/15")} />
            ))}
          </div>
        </div>

        {next ? (
          <Link href={`/learn/${FREE_SLUG}/${next.day}`} className={`${btn.primary} ${size.lg} mt-6 w-full sm:w-auto`}>
            <PlayCircle className="size-5" aria-hidden /> {prog.completed ? `Continue: Free lesson ${next.day}` : "Start Free lesson 1"}
          </Link>
        ) : (
          <Link href="#tracks" className={`${btn.primary} ${size.lg} mt-6 w-full sm:w-auto`}>
            Choose your track <ArrowRight className="size-4" aria-hidden />
          </Link>
        )}
      </section>

      {/* The free lessons */}
      <section className="mt-8" aria-labelledby="free-title">
        <h2 id="free-title" className="display text-[22px] text-ink sm:text-[26px]">Your free lessons</h2>
        <ol className="mt-4 grid gap-4 md:grid-cols-3">
          {prog.days.map(({ module: m, status }, i) => {
            const done = status === "done";
            const up = m.day === next?.day;
            const mod = freeCourse.modules[i];
            return (
              <li key={m.day}>
                <Link href={`/learn/${FREE_SLUG}/${m.day}`} className="ink-block block-press flex h-full flex-row gap-3 bg-card p-3 md:flex-col md:p-0">
                  <div className="relative w-28 shrink-0 self-start overflow-hidden rounded-[10px] border border-edge sm:w-36 md:w-full md:self-stretch md:rounded-none md:border-0 md:border-b-2">
                    <LessonThumb thumb={m.thumb} index={i} />
                  </div>
                  <div className="min-w-0 flex-1 md:p-4 md:pt-1">
                    <p className="label flex flex-wrap items-center gap-x-2 text-muted">
                      <span>Free lesson {m.day}</span>
                      <span className="inline-flex items-center gap-1"><Clock className="size-3" aria-hidden /> {getLesson(m.lesson)?.minutes ?? 20} min</span>
                    </p>
                    <h3 className="mt-1 text-[16px] font-bold leading-snug text-ink">{m.title}</h3>
                    <p className="mt-1 line-clamp-2 text-[13.5px] leading-snug text-muted sm:line-clamp-3">{mod.promise}</p>
                    <p className="mt-2">
                      {done ? (
                        <span className="label inline-flex items-center gap-1 rounded-full bg-[#e3f5e9] px-2 py-0.5 text-success"><Check className="size-3" strokeWidth={3} aria-hidden /> Done</span>
                      ) : up ? (
                        <span className="label inline-flex items-center gap-1 rounded-full bg-brand px-2 py-0.5 text-ink">Up next</span>
                      ) : (
                        <span className="label inline-flex items-center gap-1 rounded-full bg-wash px-2 py-0.5 text-ink">Free</span>
                      )}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Every lesson ahead, locked, with the way to unlock each track */}
      <section id="tracks" className="mt-10 scroll-mt-20" aria-labelledby="tracks-title">
        <Eyebrow hue="blue">{allDone ? "Your next step" : "The path ahead"}</Eyebrow>
        <h2 id="tracks-title" className="display mt-3 text-[24px] leading-tight text-ink sm:text-[30px]">Choose your track</h2>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
          Every lesson after the free ones, in order. Tap any lesson to see what it builds. Pay once to unlock a whole track; the Main Track includes all of the Fast Track.
        </p>
        <div className="mt-5 max-w-3xl">
          <TrackPicker tracks={picker} />
        </div>
      </section>

      {/* The community they joined */}
      <section className="ink-block mt-10 flex flex-col gap-4 bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-edge bg-[#e3f5e9] text-success">
            <MessageCircle className="size-5" aria-hidden />
          </span>
          <div>
            <p className="text-[16px] font-bold text-ink">Stuck? Ask the community</p>
            <p className="text-[13.5px] text-muted">Students help each other in the Stynark WhatsApp group.</p>
          </div>
        </div>
        <a href={whatsapp} target="_blank" rel="noopener" className={`${btn.secondary} ${size.md} w-full sm:w-auto`}>
          Open WhatsApp <ArrowRight className="size-4" aria-hidden />
        </a>
      </section>
    </div>
  );
}
