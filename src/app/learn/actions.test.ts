import { beforeEach, describe, expect, it, vi } from "vitest";

// The quiz and task actions decide on the server who may grade which lesson. These tests call
// them directly, the way a tampered browser could, with the real access rules: free students
// (after the community step) may only earn progress on the free lessons; every track lesson needs
// a paid track. Finishing the last free lesson sends one follow-up email.
vi.mock("server-only", () => ({}));
vi.mock("next/server", () => ({ after: (fn: () => unknown) => fn(), connection: async () => {} }));
vi.mock("next/navigation", () => ({
  redirect: (to: string) => {
    throw new Error(`REDIRECT ${to}`);
  },
  forbidden: () => {
    throw new Error("FORBIDDEN");
  },
}));
vi.mock("@/lib/server/product-events", () => ({ productEvent: vi.fn() }));
vi.mock("@/lib/certificate-delivery", () => ({ emailCertificate: vi.fn() }));
vi.mock("@/lib/certificates", () => ({ issueCertificate: vi.fn() }));

const user = { id: "u1", email: "ada@example.com", name: "Ada Obi", whatsapp: "", joined: true };
let sub: { plan: string } | null = null;
vi.mock("@/lib/supabase/server", () => ({ getCurrentUser: async () => user }));
vi.mock("@/lib/membership", () => ({ getMySubscription: async () => sub, hasAccess: (s: unknown) => Boolean(s) }));
vi.mock("@/lib/dashboard", () => ({ studentName: async (u: { name: string }) => u.name }));
const sendEmail = vi.fn(async (msg: { to: string }) => ({ ok: true, to: msg.to }));
vi.mock("@/lib/email", () => ({ canEmailAnyone: () => true, sendEmail: (msg: { to: string }) => sendEmail(msg) }));

type Row = { lesson_id: string; completed_at: string | null };
const rows: Record<string, Row> = {};
const awarded = new Set<string>();
vi.mock("@/lib/learning/store", () => ({
  getStore: () => ({
    load: async () => ({ xp: 0, lessons: structuredClone(rows), finals: {}, days: [] }),
    saveLesson: async (_: string, row: Row) => void (rows[row.lesson_id] = row),
    saveFinal: async () => {},
    award: async (_: string, kind: string, ref: string) => !awarded.has(`${kind}:${ref}`) && Boolean(awarded.add(`${kind}:${ref}`)),
    touchDay: async () => {},
    events: async () => [],
  }),
}));

const { completeTask, submitQuiz } = await import("./actions");
const { getLesson } = await import("@/content/lessons");
const { freeCourse } = await import("@/lib/free-course");

/** Complete a lesson for real: confirm its task, then pass its quiz with the right answers. */
async function finish(slug: string, day: number, lessonId: string) {
  await completeTask(slug, day);
  return submitQuiz(slug, day, getLesson(lessonId)!.quiz.map((q) => q.answer));
}

describe("lesson actions: free lessons and paid tracks", () => {
  beforeEach(() => {
    for (const k of Object.keys(rows)) delete rows[k];
    awarded.clear();
    sendEmail.mockClear();
    user.joined = true;
    sub = null;
  });

  it("lets a free student who joined the community complete a free lesson, and says how far through they are", async () => {
    const r = await finish("free", 1, "free-first-website");
    expect(r.ok && r.completed).toBe(true);
    expect(r.ok && r.free).toEqual({ done: 1, total: freeCourse.modules.length });
    expect(rows["free-first-website"]?.completed_at).toBeTruthy();
  });

  it("sends a free student who hasn't joined the community to the community step, saving nothing", async () => {
    user.joined = false;
    await expect(completeTask("free", 1)).rejects.toThrow("REDIRECT /start");
    expect(rows).toEqual({});
  });

  it("never lets a free student grade a track lesson", async () => {
    for (const [slug, day] of [["fast-track", 1], ["fast-track", 4], ["main-track", 17]] as const) {
      await expect(completeTask(slug, day)).rejects.toThrow("REDIRECT /dashboard");
      await expect(submitQuiz(slug, day, [0, 0, 0, 0, 0])).rejects.toThrow("REDIRECT /dashboard");
    }
    expect(rows).toEqual({});
    expect(awarded.size).toBe(0);
  });

  it("emails the follow-up once, when the last free lesson is finished", async () => {
    await finish("free", 1, "free-first-website");
    await finish("free", 2, "free-ai-agents");
    expect(sendEmail).not.toHaveBeenCalled();
    const r = await finish("free", 3, "free-make-money");
    expect(r.ok && r.free).toEqual({ done: 3, total: 3 });
    expect(sendEmail).toHaveBeenCalledTimes(1);
    expect(sendEmail.mock.calls[0][0]).toMatchObject({ to: "ada@example.com" });
    await finish("free", 3, "free-make-money");
    expect(sendEmail).toHaveBeenCalledTimes(1);
  });

  it("opens track lessons to members, and doesn't send the free follow-up to someone who has paid", async () => {
    sub = { plan: "fast_track" };
    expect((await completeTask("fast-track", 9)).ok).toBe(true);
    await expect(completeTask("main-track", 17)).rejects.toThrow("FORBIDDEN");
    await finish("free", 3, "free-make-money");
    expect(sendEmail).not.toHaveBeenCalled();
  });
});
