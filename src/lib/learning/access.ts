import "server-only";
import { forbidden, redirect } from "next/navigation";
import { connection } from "next/server";
import { fastTrack, mainTrack, type Track } from "@/lib/curriculum";
import { START_PATH } from "@/lib/free-course";
import { getMySubscription, hasAccess } from "@/lib/membership";
import { studentName } from "@/lib/dashboard";
import { getCurrentUser } from "@/lib/supabase/server";

export const trackSlugs: Record<string, Track> = { "fast-track": fastTrack, "main-track": mainTrack };
export const slugOf = (t: Track) => (t.id === "main_track" ? "main-track" : "fast-track");

/**
 * A signed-in student. `tracks` are the tracks they paid for (the Main Track includes the Fast
 * Track); `paid` is false for a free student, who owns none. `joined` means they did the
 * community step that opens the free lessons.
 */
export type Learner = { id: string; name: string; email: string; tracks: Track["id"][]; paid: boolean; joined: boolean };

/** Any signed-in student, paid or free. Visitors go to sign in. */
export async function requireStudent(next: string): Promise<Learner> {
  await connection();
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(next)}`);
  const sub = await getMySubscription();
  const paid = hasAccess(sub);
  return {
    id: user.id,
    name: await studentName(user),
    email: user.email,
    tracks: !paid ? [] : sub!.plan === "main_track" ? ["fast_track", "main_track"] : ["fast_track"],
    paid,
    joined: user.joined,
  };
}

/** A paying member. Free students go to their dashboard, where the free lessons and the way to enroll are. */
export async function requireLearner(next: string): Promise<Learner> {
  const learner = await requireStudent(next);
  if (!learner.paid) redirect("/dashboard");
  return learner;
}

/** Someone who may take the free lessons: a paying member, or a free student who did the community step. */
export async function requireFreeStudent(next: string): Promise<Learner> {
  const learner = await requireStudent(next);
  if (!learner.paid && !learner.joined) redirect(START_PATH);
  return learner;
}

/** Resolve a track slug the learner may open. A track their plan doesn't include is a 403 (with the way to upgrade). */
export function learnerTrack(learner: Learner, slug: string): Track | null {
  const track = trackSlugs[slug];
  if (!track) return null;
  if (!learner.tracks.includes(track.id)) forbidden();
  return track;
}
