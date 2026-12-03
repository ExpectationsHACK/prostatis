"use server";

import { after } from "next/server";
import { getLesson, milestones } from "@/content/lessons";
import { emailCertificate } from "@/lib/certificate-delivery";
import { issueCertificate } from "@/lib/certificates";
import { canEmailAnyone, sendEmail } from "@/lib/email";
import { freeLessonsDoneEmail } from "@/lib/email-templates";
import { freeCourse, freeModule, FREE_SLUG, FREE_TOTAL } from "@/lib/free-course";
import { learnerTrack, requireFreeStudent, requireLearner } from "@/lib/learning/access";
import {
  badges,
  certificateId,
  FINAL_PASS_MARK,
  finalRetryAt,
  finalQuestions,
  grade,
  lagosDay,
  levelFor,
  streaks,
  trackProgress,
  XP,
  type Badge,
  type Graded,
  type LearnerState,
  type LessonRow,
} from "@/lib/learning/engine";
import { getStore, type Store } from "@/lib/learning/store";
import { productEvent } from "@/lib/server/product-events";

export type ActionResult =
  | { ok: false; error: string }
  | {
      ok: true;
      graded?: Graded;
      xpGained: number;
      completed: boolean;
      xp: number;
      streak: number;
      /** Set when this action pushed the learner into a new level. */
      levelUp?: { level: number; name: string };
      /** Badges earned by this action. */
      newBadges: { name: string; desc: string }[];
      /** On a free lesson: how many of the free lessons are now complete. */
      free?: { done: number; total: number };
    };

const freeLessons = new Set(freeCourse.modules.map((m) => m.lesson));
/** A free lesson's own milestone badge: the only badges the free course has. */
const freeBadges = (s: LearnerState): Badge[] =>
  milestones.filter((m) => freeLessons.has(m.lesson)).map((m) => ({ id: `m:${m.lesson}`, name: m.name, desc: m.desc, icon: "medal", earned: Boolean(s.lessons[m.lesson]?.completed_at) }));

/**
 * The lesson an action may grade, checked on the server: the free lessons for anyone who did the
 * community step, every other lesson only for members whose track includes it.
 */
async function open(slug: unknown, day: unknown) {
  if (typeof slug !== "string" || !Number.isInteger(day)) return null;
  if (slug === FREE_SLUG) {
    const learner = await requireFreeStudent(`/learn/${slug}/${day}`);
    const mod = freeModule(day as number);
    const lesson = mod && getLesson(mod.lesson);
    if (!mod || !lesson) return null;
    const store = getStore();
    return { learner, free: true, badgesOf: freeBadges, lesson, store, state: await store.load(learner.id) };
  }
  const learner = await requireLearner(`/learn/${slug}/${day}`);
  const track = learnerTrack(learner, slug);
  const mod = track?.modules.find((m) => m.day === day);
  const lesson = mod && getLesson(mod.lesson);
  if (!track || !mod || !lesson) return null;
  const store = getStore();
  const state = await store.load(learner.id);
  return { learner, free: false, badgesOf: (s: LearnerState) => badges(track, s, milestones), lesson, store, state };
}

/**
 * The follow-up when a free student finishes the last free lesson: one email, right away, with what
 * each track adds. Sent once (the lesson's XP is awarded once), and never to someone who has paid.
 */
function afterFreeCourse(learner: { id: string; email: string; name: string; paid: boolean }, lessonId: string) {
  if (learner.paid || lessonId !== freeCourse.modules[FREE_TOTAL - 1].lesson) return;
  productEvent(learner.id, "free_lessons_completed");
  if (!learner.email || !canEmailAnyone()) return;
  after(() =>
    sendEmail({ to: learner.email, ...freeLessonsDoneEmail(learner.name) })
      .then((r) => r.ok || console.error("free follow-up email", r.error))
      .catch((e) => console.error("free follow-up email", e)),
  );
}

const blank = (lesson_id: string): LessonRow => ({ lesson_id, quiz_best: 0, quiz_total: 0, quiz_passed_at: null, task_done_at: null, completed_at: null });

/** A lesson is complete once its quiz is passed and its practical task is confirmed. */
async function finish(store: Store, userId: string, row: LessonRow, onFirstComplete?: () => void) {
  let gained = 0;
  if (row.quiz_passed_at && row.task_done_at && !row.completed_at) {
    row.completed_at = new Date().toISOString();
    if (await store.award(userId, "lesson", row.lesson_id, XP.lesson)) {
      gained += XP.lesson;
      productEvent(userId, "lesson_completed", { lesson: row.lesson_id, quiz_score: row.quiz_best, quiz_total: row.quiz_total });
      onFirstComplete?.();
    }
  }
  await store.saveLesson(userId, row);
  await store.touchDay(userId, lagosDay());
  return gained;
}

type BadgesOf = (s: LearnerState) => Badge[];

async function summary(store: Store, userId: string, badgesOf: BadgesOf, before: LearnerState, xpGained: number, completed: boolean, graded?: Graded, free = false): Promise<ActionResult> {
  const s: LearnerState = await store.load(userId);
  const was = levelFor(before.xp);
  const now = levelFor(s.xp);
  const had = new Set(badgesOf(before).filter((b) => b.earned).map((b) => b.id));
  return {
    ok: true,
    graded,
    xpGained,
    completed,
    xp: s.xp,
    streak: streaks(s.days).current,
    levelUp: now.level > was.level ? { level: now.level, name: now.name } : undefined,
    newBadges: badgesOf(s)
      .filter((b) => b.earned && !had.has(b.id))
      .map(({ name, desc }) => ({ name, desc })),
    free: free ? { done: trackProgress(freeCourse, s).completed, total: FREE_TOTAL } : undefined,
  };
}

export async function submitQuiz(slug: string, day: number, answers: number[]): Promise<ActionResult> {
  const ctx = await open(slug, day);
  if (!ctx) return { ok: false, error: "This lesson isn't open yet." };
  const { learner, lesson, store, state } = ctx;

  const g = grade(lesson.quiz, Array.isArray(answers) ? answers.slice(0, lesson.quiz.length) : []);
  const row = { ...(state.lessons[lesson.id] ?? blank(lesson.id)) };
  row.quiz_best = Math.max(row.quiz_best, g.score);
  row.quiz_total = g.total;
  let gained = 0;
  if (g.passed) {
    row.quiz_passed_at ??= new Date().toISOString();
    if (await store.award(learner.id, "quiz", lesson.id, g.score * XP.perCorrect)) gained += g.score * XP.perCorrect;
    if (g.score === g.total && (await store.award(learner.id, "perfect", lesson.id, XP.perfect))) gained += XP.perfect;
  }
  const wasDone = Boolean(row.completed_at);
  gained += await finish(store, learner.id, row, () => ctx.free && afterFreeCourse(learner, lesson.id));
  return summary(store, learner.id, ctx.badgesOf, state, gained, !wasDone && Boolean(row.completed_at), g, ctx.free);
}

export async function completeTask(slug: string, day: number): Promise<ActionResult> {
  const ctx = await open(slug, day);
  if (!ctx) return { ok: false, error: "This lesson isn't open yet." };
  const { learner, lesson, store, state } = ctx;

  const row = { ...(state.lessons[lesson.id] ?? blank(lesson.id)) };
  row.task_done_at ??= new Date().toISOString();
  let gained = (await store.award(learner.id, "task", lesson.id, XP.task)) ? XP.task : 0;
  const wasDone = Boolean(row.completed_at);
  gained += await finish(store, learner.id, row, () => ctx.free && afterFreeCourse(learner, lesson.id));
  return summary(store, learner.id, ctx.badgesOf, state, gained, !wasDone && Boolean(row.completed_at), undefined, ctx.free);
}

export async function submitFinal(slug: string, answers: number[]): Promise<ActionResult> {
  if (typeof slug !== "string") return { ok: false, error: "Unknown track." };
  const learner = await requireLearner(`/learn/${slug}/final`);
  const track = learnerTrack(learner, slug);
  if (!track) return { ok: false, error: "Unknown track." };
  const store = getStore();
  const state = await store.load(learner.id);
  if (!trackProgress(track, state).allDone) return { ok: false, error: "Finish every lesson to unlock the final assessment." };

  const prev = state.finals[track.id];
  const now = new Date();
  const wait = finalRetryAt(prev, now);
  if (wait) {
    const at = wait.toLocaleTimeString("en-NG", { hour: "numeric", minute: "2-digit", timeZone: "Africa/Lagos" });
    return { ok: false, error: `You can retake the final at ${at}. Use the time to re-read the lessons you weren't sure about.` };
  }
  const questions = finalQuestions(track, (id) => getLesson(id)?.quiz ?? []);
  const g = grade(questions, Array.isArray(answers) ? answers.slice(0, questions.length) : [], FINAL_PASS_MARK, { feedback: "on-pass" });
  const row = {
    track: track.id,
    best: Math.max(prev?.best ?? 0, g.score),
    total: g.total,
    passed_at: prev?.passed_at ?? (g.passed ? now.toISOString() : null),
    certificate_id: prev?.certificate_id ?? (g.passed ? certificateId(learner.id, track.id, now) : null),
    updated_at: now.toISOString(),
  };
  await store.saveFinal(learner.id, row);
  await store.touchDay(learner.id, lagosDay());
  if (row.passed_at && row.certificate_id) {
    // Record the certificate once, then email it after the response so the result shows instantly.
    const cert = await issueCertificate({
      id: row.certificate_id,
      user_id: learner.id,
      track: track.id,
      name: learner.name,
      email: learner.email || null,
      score: row.best,
      total: row.total,
      issued_at: row.passed_at,
    });
    if (!cert.emailed_at) after(() => emailCertificate(cert).catch((e) => console.error("certificate email", e)));
  }
  const gained = g.passed && (await store.award(learner.id, "final", track.id, XP.final)) ? XP.final : 0;
  if (gained) productEvent(learner.id, "final_passed", { track: track.id, score: g.score, total: g.total });
  return summary(store, learner.id, (s) => badges(track, s, milestones), state, gained, g.passed, g);
}
