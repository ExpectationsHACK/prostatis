import { Check, Clock, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Eyebrow } from "@/components/eyebrow";
import { whatsappInvite } from "@/lib/community";
import { studentName } from "@/lib/dashboard";
import { freeCourse, FREE_TOTAL, START_PATH } from "@/lib/free-course";
import { getLesson } from "@/content/lessons";
import { pillarClasses } from "@/lib/hues";
import { getMySubscription, hasAccess } from "@/lib/membership";
import { createClient, getCurrentUser } from "@/lib/supabase/server";
import { JoinStep } from "./join-step";

export const metadata: Metadata = { title: "Join the community", robots: { index: false } };

const steps = ["Account", "Community", "Free lessons"];

/**
 * Between signing up and the free lessons: every free student joins the WhatsApp community once.
 * Members and students who already did it go straight to their dashboard.
 */
export default async function StartPage() {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${START_PATH}`);
  if (user.joined || hasAccess(await getMySubscription())) redirect("/dashboard");

  const supabase = await createClient();
  const [name, profile] = await Promise.all([studentName(user), supabase.from("profiles").select("whatsapp_number").eq("id", user.id).maybeSingle()]);
  const first = name.split(" ")[0];
  const hasNumber = Boolean(profile.data?.whatsapp_number || user.whatsapp);

  return (
    <div className="mx-auto max-w-[480px] px-4 pb-14 pt-6 sm:pt-12">
      <ol className="grid grid-cols-3 gap-2" aria-label="Getting started">
        {steps.map((s, i) => (
          <li key={s} className="min-w-0" aria-current={i === 1 ? "step" : undefined}>
            <span className={"block h-1.5 rounded-full " + (i === 0 ? "bg-success" : i === 1 ? "bg-brand" : "bg-wash")} aria-hidden />
            <span className={"mt-2 flex items-center gap-1 truncate text-[12.5px] font-semibold " + (i === 1 ? "text-ink" : "text-muted")}>
              {i === 0 && <Check className="size-3.5 shrink-0 text-success" strokeWidth={3} aria-hidden />}
              {s}
              {i === 0 && <span className="sr-only">(done)</span>}
            </span>
          </li>
        ))}
      </ol>

      <Eyebrow hue="green" className="mt-8">One last step</Eyebrow>
      <h1 className="display mt-3 text-[30px] leading-[1.08] text-ink sm:text-[40px]">
        Join the community{first ? `, ${first}` : ""}
      </h1>
      <p className="mt-3 text-[16px] leading-relaxed text-muted">
        Your {FREE_TOTAL} free lessons open as soon as you join. It&apos;s where students ask questions, share what they build and hear about new lessons first.
      </p>

      <div className="ink-block mt-6 bg-card p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-edge bg-[#e3f5e9] text-success">
            <MessageCircle className="size-6" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="display text-[18px] leading-tight text-ink">Stynark community</p>
            <p className="text-[13.5px] text-muted">WhatsApp group · free to join</p>
          </div>
        </div>
        <ul className="mt-4 space-y-2">
          {["Ask questions and get unstuck", "See what other students are building", "Hear about new lessons and tools first"].map((x) => (
            <li key={x} className="flex items-start gap-2.5 text-[15px] text-ink">
              <span className="mt-[3px] grid size-[18px] shrink-0 place-items-center rounded-full bg-success text-white">
                <Check className="size-3" strokeWidth={3.5} aria-hidden />
              </span>
              {x}
            </li>
          ))}
        </ul>
        <div className="mt-5 border-t border-dashed border-line pt-5">
          <JoinStep invite={whatsappInvite} askNumber={!hasNumber} />
        </div>
      </div>

      <section className="mt-9" aria-labelledby="unlocks">
        <h2 id="unlocks" className="label text-muted">Opens when you join</h2>
        <ol className="mt-3 space-y-2.5">
          {freeCourse.modules.map((m) => {
            const hue = pillarClasses(m.pillar);
            return (
              <li key={m.day} className="flex gap-3 rounded-[14px] border border-edge bg-card p-3.5">
                <span className={`display grid size-9 shrink-0 place-items-center rounded-full ${hue.wash} ${hue.text} text-[15px]`}>{m.day}</span>
                <div className="min-w-0">
                  <p className="text-[15px] font-bold leading-snug text-ink">{m.title}</p>
                  <p className="mt-0.5 text-[13.5px] leading-snug text-muted">{m.promise}</p>
                  <p className="mt-1.5 flex items-center gap-1 text-[12.5px] font-semibold text-muted">
                    <Clock className="size-3.5" aria-hidden /> {getLesson(m.lesson)?.minutes ?? 20} min
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
