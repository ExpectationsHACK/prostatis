import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, BookA, BookOpen, CheckCircle2, Clock, ExternalLink, Gift, KeyRound, Lock, Package, Sparkles, Target } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonBody, Rich, slugTerm } from "@/components/learn/lesson-body";
import { ReadingProgress } from "@/components/learn/reading-progress";
import { Quiz } from "@/components/learn/quiz";
import { TaskCheck } from "@/components/learn/task-card";
import { UnlockOptions } from "@/components/learn/unlock-options";
import { btn, size } from "@/components/ui";
import { getLesson } from "@/content/lessons";
import type { Lesson } from "@/content/types";
import { fastTrack, type Pillar, type Track } from "@/lib/curriculum";
import { bridgeTarget, freeCourse, freeModule, FREE_SLUG, FREE_TOTAL, type FreeModule } from "@/lib/free-course";
import { learnerTrack, requireFreeStudent, requireStudent, slugOf, trackSlugs } from "@/lib/learning/access";
import { PASS_MARK, publicQuestions, trackProgress, XP, type LessonRow } from "@/lib/learning/engine";
import { getStore } from "@/lib/learning/store";
import { PillarTag } from "@/components/pillar-tag";

type Params = { params: Promise<{ track: string; day: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { track: slug, day } = await params;
  if (slug === FREE_SLUG) {
    const m = freeModule(Number(day));
    return { title: m ? `Free lesson ${m.day}: ${m.title}` : "Lesson" };
  }
  const mod = trackSlugs[slug]?.modules.find((m) => m.day === Number(day));
  const lesson = mod && getLesson(mod.lesson);
  return { title: lesson ? `Lesson ${mod.day}: ${lesson.title}` : "Lesson" };
}

export default async function LessonPage({ params }: Params) {
  const { track: slug, day: dayParam } = await params;
  const day = Number(dayParam);
  return slug === FREE_SLUG ? freeLesson(day) : trackLesson(slug, day, dayParam);
}

/** A free lesson: open to anyone who did the community step; it ends on a bridge to a paid lesson. */
async function freeLesson(day: number) {
  const learner = await requireFreeStudent(`/learn/${FREE_SLUG}/${day}`);
  const mod = freeModule(day);
  const lesson = mod && getLesson(mod.lesson);
  if (!mod || !lesson) notFound();
  const state = await getStore().load(learner.id);
  const prog = trackProgress(freeCourse, state);
  const next = freeModule(day + 1);
  return (
    <LessonView
      slug={FREE_SLUG}
      day={day}
      total={FREE_TOTAL}
      label={`Free lesson ${day} of ${FREE_TOTAL}`}
      free
      back={{ href: "/dashboard", label: "Your free lessons" }}
      lesson={lesson}
      pillar={mod.pillar}
      row={state.lessons[lesson.id]}
      doneLessons={prog.completed}
      ending={<FreeBridge mod={mod} next={next} done={prog.completed} paid={learner.paid} />}
    />
  );
}

/** A track lesson: open to members whose track includes it; free students see what it covers and how to unlock it. */
async function trackLesson(slug: string, day: number, dayParam: string) {
  const learner = await requireStudent(`/learn/${slug}/${dayParam}`);
  const found = trackSlugs[slug];
  const foundMod = found?.modules.find((m) => m.day === day);
  const foundLesson = foundMod && getLesson(foundMod.lesson);
  if (!found || !foundMod || !foundLesson) notFound();
  if (!learner.paid) return <LockedLesson track={found} day={day} lesson={foundLesson} pillar={foundMod.pillar} summary={foundMod.summary} />;

  const track = learnerTrack(learner, slug)!;
  const state = await getStore().load(learner.id);
  const prog = trackProgress(track, state);
  const prev = track.modules.find((m) => m.day === day - 1);
  const next = track.modules.find((m) => m.day === day + 1);
  const row = state.lessons[foundLesson.id];
  const done = Boolean(row?.completed_at);
  return (
    <LessonView
      slug={slug}
      day={day}
      total={track.modules.length}
      label={`Lesson ${day} of ${track.modules.length}`}
      back={{ href: `/learn/${slug}`, label: track.name }}
      lesson={foundLesson}
      pillar={foundMod.pillar}
      track={track}
      row={row}
      doneLessons={prog.completed}
      ending={
        <nav className="mt-10 sm:mt-14 flex items-center justify-between gap-3 border-t border-edge pt-6" aria-label="Lesson navigation">
          {prev ? (
            <Link href={`/learn/${slug}/${prev.day}`} className={`${btn.secondary} ${size.md}`}>
              <ArrowLeft className="size-4" aria-hidden /> Lesson {prev.day}
            </Link>
          ) : <span />}
          {next ? (
            // Every lesson is open, so the next one is always a tap away; it's highlighted once this one is done.
            <Link href={`/learn/${slug}/${next.day}`} className={`${done ? btn.primary : btn.secondary} ${size.md}`}>
              Lesson {next.day} <ArrowRight className="size-4" aria-hidden />
            </Link>
          ) : (
            <Link href={`/learn/${slug}/final`} className={`${btn.primary} ${size.md}`}>
              Final assessment <ArrowRight className="size-4" aria-hidden />
            </Link>
          )}
        </nav>
      }
    />
  );
}

/**
 * The end of a free lesson: one named paid lesson it leads to, then a single next step. After the
 * first two that's the next free lesson; after the last, it's choosing a track.
 */
function FreeBridge({ mod, next, done, paid }: { mod: FreeModule; next?: FreeModule; done: number; paid: boolean }) {
  const target = bridgeTarget(mod.bridge);
  return (
    <section id="next" className="mt-12 scroll-mt-24 border-t border-edge pt-8" aria-labelledby="bridge-title">
      <p className="label text-brand-text">Where this leads</p>
      <h2 id="bridge-title" className="display mt-1 text-[25px] leading-tight text-ink sm:text-[30px]">
        {next ? "This is where the full course takes it" : "You're ready for the full system"}
      </h2>
      {target && (
        <Link href={`/learn/${slugOf(target.track)}/${target.mod.day}`} className="ink-block block-press mt-5 flex items-center gap-3 bg-card p-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-edge bg-wash text-ink">
            <Lock className="size-5" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="label block text-muted">{target.track.name} · Lesson {target.mod.day}</span>
            <span className="block text-[16px] font-bold leading-snug text-ink">{target.mod.title}</span>
          </span>
          <ArrowRight className="size-4 shrink-0 text-muted" aria-hidden />
        </Link>
      )}
      <p className="mt-4 text-[16px] leading-[1.7] text-ink/90">{mod.bridge.text}</p>

      <div className="mt-5 rounded-[12px] border border-edge bg-card p-3.5">
        <p className="text-[14px] font-semibold text-ink">
          {done >= FREE_TOTAL ? `You've completed all ${FREE_TOTAL} free lessons.` : `You've completed ${done} of ${FREE_TOTAL} free lessons.`}
        </p>
        <div className="mt-2 grid gap-1" style={{ gridTemplateColumns: `repeat(${FREE_TOTAL}, minmax(0, 1fr))` }} aria-hidden>
          {freeCourse.modules.map((m, i) => (
            <span key={m.day} className={"h-2 rounded-full border border-edge " + (i < done ? "bg-success" : "bg-paper")} />
          ))}
        </div>
      </div>

      {next ? (
        <div className="mt-6">
          <p className="text-[14px] text-muted">
            Up next: <span className="font-semibold text-ink">{next.title}</span>
          </p>
          {/* The title sits above: on a phone it doesn't fit inside one button line. */}
          <Link href={`/learn/${FREE_SLUG}/${next.day}`} className={`${btn.primary} ${size.lg} mt-2 w-full sm:w-auto`}>
            Start Free lesson {next.day} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      ) : paid ? (
        <Link href="/learn" className={`${btn.primary} ${size.lg} mt-6 w-full sm:w-auto`}>
          Back to your track <ArrowRight className="size-4" aria-hidden />
        </Link>
      ) : (
        <div className="mt-6">
          <UnlockOptions />
        </div>
      )}
    </section>
  );
}

/** A paid lesson seen by a free student: what it builds and covers, never its content, and the way to unlock it. */
function LockedLesson({ track, day, lesson, pillar, summary }: { track: Track; day: number; lesson: Lesson; pillar: Pillar; summary: string }) {
  const inFast = fastTrack.modules.some((m) => m.lesson === lesson.id);
  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <Link href="/dashboard" className="label inline-flex items-center gap-1.5 text-muted hover:text-ink">
        <ArrowLeft className="size-3.5" aria-hidden /> Your dashboard
      </Link>
      <header className="mt-5">
        <p className="flex flex-wrap items-center gap-2">
          <span className="label inline-flex items-center gap-1.5 rounded-full border border-edge bg-wash px-2 py-1 text-ink">
            <Lock className="size-3.5" aria-hidden /> {track.name} · Lesson {day} of {track.modules.length}
          </span>
          <PillarTag pillar={pillar} />
        </p>
        <h1 className="display mt-3 text-balance text-[30px] leading-[1.05] text-ink sm:text-[48px]">{lesson.title}</h1>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-ink/85">{summary}</p>
      </header>
      <div className="ink-block mt-6 bg-brand p-5">
        <p className="label flex items-center gap-1.5 text-ink"><Target className="size-3.5" aria-hidden /> By the end of this lesson you&apos;ll have</p>
        <p className="mt-1.5 text-[16px] font-bold leading-snug text-ink sm:text-[17px]">{lesson.outcome}</p>
      </div>
      <div className="mt-5 rounded-[12px] border border-edge bg-card p-4">
        <p className="label flex items-center gap-1.5 text-ink"><BookOpen className="size-3.5" aria-hidden /> What it covers · {lesson.minutes} min</p>
        <ol className="mt-2 space-y-1.5 text-[15px] text-ink">
          {lesson.sections.map((s, i) => (
            <li key={s.heading} className="flex gap-2">
              <span className="w-5 shrink-0 font-semibold text-muted">{i + 1}.</span> {s.heading}
            </li>
          ))}
        </ol>
      </div>
      <section className="mt-10" aria-labelledby="unlock-title">
        <p className="label text-brand-text">Locked</p>
        <h2 id="unlock-title" className="display mt-1 text-[25px] leading-tight text-ink sm:text-[30px]">
          {inFast ? "Unlock this lesson with either track" : "This lesson is in the Main Track"}
        </h2>
        <div className="mt-5">
          <UnlockOptions only={inFast ? undefined : "main_track"} />
        </div>
      </section>
      <p className="mt-8 text-center text-[14.5px] text-muted">
        Not ready yet?{" "}
        <Link href="/dashboard" className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4">
          Your free lessons are waiting
        </Link>
      </p>
    </article>
  );
}

/** The lesson itself, the same for free and track lessons: intro, body, mission, takeaways and quiz, then `ending`. */
function LessonView({
  slug,
  day,
  total,
  label,
  free = false,
  back,
  lesson,
  pillar,
  track,
  row,
  doneLessons,
  ending,
}: {
  slug: string;
  day: number;
  total: number;
  label: string;
  free?: boolean;
  back: { href: string; label: string };
  lesson: Lesson;
  pillar: Pillar;
  track?: Track;
  row?: LessonRow;
  doneLessons: number;
  ending: ReactNode;
}) {
  const done = Boolean(row?.completed_at);
  const steps = [
    { label: "Read the lesson", ok: true },
    { label: "Do the task", ok: Boolean(row?.task_done_at) },
    { label: "Pass the quiz", ok: Boolean(row?.quiz_passed_at) },
  ];

  const terms = lesson.sections.flatMap((sec) => sec.blocks).flatMap((b) => (b.t === "define" ? [b.term] : []));
  const maxXp = XP.lesson + XP.task + lesson.quiz.length * XP.perCorrect + XP.perfect;
  const extra = free ? [] : [{ id: "resources", label: "Go deeper" }];

  return (
    <>
      <ReadingProgress day={day} total={total} title={lesson.title} doneLessons={doneLessons} steps={[steps[0], steps[1], steps[2]]} />
      <article className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
        <Link href={back.href} className="label inline-flex items-center gap-1.5 text-muted hover:text-ink">
          <ArrowLeft className="size-3.5" aria-hidden /> {back.label}
        </Link>

        <header className="mt-5">
          <p className="flex flex-wrap items-center gap-2">
            <span className="label text-brand-text">{label}</span>
            {free && <span className="label inline-flex items-center gap-1 rounded-full border border-edge bg-[#e3f5e9] px-2 py-0.5 text-success"><Gift className="size-3" aria-hidden /> Free</span>}
            <PillarTag pillar={pillar} />
          </p>
          <h1 className="display mt-2 text-balance text-[30px] leading-[1.05] text-ink sm:text-[48px]">{lesson.title}</h1>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="label inline-flex items-center gap-1.5 rounded-full border border-edge bg-card px-2 py-1 text-ink"><Clock className="size-3.5" aria-hidden /> {lesson.minutes} min</span>
            <span className="label inline-flex items-center gap-1.5 rounded-full border border-edge bg-[#f2c230] px-2 py-1 text-ink"><Sparkles className="size-3.5" aria-hidden /> Up to {maxXp} XP</span>
            {done && <span className="label inline-flex items-center gap-1.5 rounded-full border border-edge bg-[#e3f5e9] px-2 py-1 text-success"><CheckCircle2 className="size-3.5" aria-hidden /> Complete</span>}
          </div>
        </header>

        <div className="ink-block mt-6 bg-brand p-5">
          <p className="label flex items-center gap-1.5 text-ink"><Target className="size-3.5" aria-hidden /> By the end of today you&apos;ll have</p>
          <p className="mt-1.5 text-[16px] sm:text-[17px] font-bold leading-snug text-ink">{lesson.outcome}</p>
        </div>

        <ol className="mt-5 grid grid-cols-3 rounded-[12px] border border-edge bg-card" aria-label="Lesson checklist">
          {steps.map((s, i) => (
            <li key={s.label} className={"flex items-center gap-2 px-3 py-2.5 font-mono text-[12px] font-bold text-ink " + (i < 2 ? "border-r border-edge" : "")}>
              <span className={"grid size-5 shrink-0 place-items-center rounded-[4px] border border-edge " + (s.ok ? "bg-success text-paper" : "bg-paper")}>{s.ok ? "✓" : i + 1}</span>
              <span className="leading-tight">{s.label}</span>
            </li>
          ))}
        </ol>

        <p className="mt-8 text-[16px] sm:text-[17px] leading-[1.75] text-ink/90"><Rich text={lesson.intro} /></p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-[12px] border border-edge bg-card p-4">
            <p className="label flex items-center gap-1.5 text-ink"><Package className="size-3.5" aria-hidden /> You&apos;ll need</p>
            <ul className="mt-2 space-y-1.5">
              {lesson.youNeed.map((n) => (
                <li key={n} className="flex gap-2 text-[14.5px] leading-snug text-ink"><span className="mt-2 size-1.5 shrink-0 bg-brand" aria-hidden /><span><Rich text={n} /></span></li>
              ))}
            </ul>
          </div>
          {terms.length > 0 && (
            <div className="rounded-[12px] border border-edge bg-card p-4">
              <p className="label flex items-center gap-1.5 text-ink"><BookA className="size-3.5" aria-hidden /> New words today</p>
              <p className="mt-1 font-mono text-[12px] text-muted">Each one is explained in plain English when it comes up. Tap to jump.</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {terms.map((t) => (
                  <a key={t} href={`#term-${slugTerm(t)}`} className="rounded-full border border-edge bg-accent px-2 py-0.5 font-mono text-[12px] font-bold text-accent-ink hover:bg-ink">{t}</a>
                ))}
              </div>
              {!free && <Link href="/learn/glossary" className="label mt-3 inline-block text-brand-text underline">Full glossary →</Link>}
            </div>
          )}
        </div>

        <nav className="mt-8 rounded-[12px] border border-edge bg-card p-4" aria-label="In this lesson">
          <p className="label flex items-center gap-1.5 text-ink"><BookOpen className="size-3.5" aria-hidden /> In this lesson</p>
          <ol className="mt-2 space-y-1 font-mono text-[13px]">
            {lesson.sections.map((s, i) => (
              <li key={s.heading}><a href={`#s${i + 1}`} className="text-ink hover:text-brand-text hover:underline">{i + 1}. {s.heading}</a></li>
            ))}
            {[{ id: "task", label: "Your mission" }, ...extra, { id: "takeaways", label: "Key takeaways" }, { id: "assessment", label: "Assessment" }].map((x, i) => (
              <li key={x.id}><a href={`#${x.id}`} className="text-ink hover:text-brand-text hover:underline">{lesson.sections.length + 1 + i}. {x.label}</a></li>
            ))}
          </ol>
        </nav>

        <div className="mt-10">
          <LessonBody lesson={lesson} track={track} />
        </div>

        <section id="task" className="ink-block mt-12 scroll-mt-24 bg-card p-5 sm:p-7">
          <p className="label flex items-center justify-between gap-2 text-brand-text"><span>Your mission · do it for real</span><span className="bg-[#f2c230] px-1.5 py-0.5 text-ink">+{XP.task} XP</span></p>
          <h2 className="display mt-1 text-[22px] sm:text-[26px] text-ink">{lesson.task.title}</h2>
          <ol className="mt-4 space-y-2">
            {lesson.task.steps.map((s, i) => (
              <li key={s} className="flex gap-3 text-[15px] leading-relaxed text-ink">
                <span className="display w-5 shrink-0 text-brand-text">{i + 1}</span>
                <span><Rich text={s} /></span>
              </li>
            ))}
          </ol>
          <div className="mt-6 border-t border-dashed border-line pt-5">
            <TaskCheck slug={slug} day={day} done={lesson.task.done} confirmed={Boolean(row?.task_done_at)} celebrate={lesson.celebrate} />
          </div>
        </section>

        {/* Free lessons end on one next step, so the extra reading links stay in the tracks. */}
        {!free && (
          <section id="resources" className="mt-12 scroll-mt-24">
            <h2 className="display text-[22px] sm:text-[26px] text-ink">Go deeper</h2>
            <p className="mt-1 font-mono text-[13px] text-muted">Everything you need is on this page. These trusted free resources are here if you want more.</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {lesson.resources.map((r) => (
                <li key={r.url}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="flex h-full gap-3 rounded-[12px] border border-edge bg-card p-3 hover:bg-wash">
                    <ExternalLink className="mt-0.5 size-4 shrink-0 text-brand-text" aria-hidden />
                    <span>
                      <span className="block font-bold leading-snug text-ink">{r.label}</span>
                      <span className="mt-0.5 block font-mono text-[12px] leading-snug text-muted">{r.note}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section id="takeaways" className="ink-block mt-12 scroll-mt-24 bg-[#fff4d6] p-5 sm:p-7">
          <p className="label flex items-center gap-1.5 text-ink"><KeyRound className="size-3.5" aria-hidden /> Key takeaways</p>
          <div className="mt-3 rounded-[12px] border border-edge bg-card p-3">
            <p className="label text-brand-text">The one idea to remember</p>
            <p className="mt-1 text-[16px] font-bold leading-snug text-ink"><Rich text={lesson.core} /></p>
          </div>
          <p className="mt-3 font-mono text-[12.5px] text-muted">Everything the assessment asks is covered here. Read it once more before you start.</p>
          <ol className="mt-4 space-y-2.5">
            {lesson.recap.map((r, i) => (
              <li key={i} className="flex gap-3 text-[15.5px] leading-relaxed text-ink">
                <span className="display grid size-6 shrink-0 place-items-center rounded-[12px] border border-edge bg-card text-[13px]">{i + 1}</span>
                <span><Rich text={r} /></span>
              </li>
            ))}
          </ol>
        </section>

        <section id="assessment" className="mt-12 scroll-mt-24 border-t border-edge pt-8">
          <p className="label text-brand-text">Assessment</p>
          <h2 className="display mt-1 text-[25px] sm:text-[30px] text-ink">Check what you learned</h2>
          <div className="mt-4">
            <Quiz slug={slug} day={day} questions={publicQuestions(lesson.quiz)} passMark={PASS_MARK} passed={Boolean(row?.quiz_passed_at)} best={row?.quiz_best ?? 0} celebrate={lesson.celebrate} />
          </div>
        </section>

        {ending}
      </article>
    </>
  );
}
