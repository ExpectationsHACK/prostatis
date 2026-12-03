"use server";

import { redirect } from "next/navigation";
import { markCommunityJoined } from "@/lib/community";
import { START_PATH } from "@/lib/free-course";
import { checkWhatsapp, normaliseWhatsapp } from "@/lib/form-validation";
import { productEvent } from "@/lib/server/product-events";
import { createClient, getCurrentUser } from "@/lib/supabase/server";

export type StartState = { error?: string; whatsapp?: string; value?: string } | undefined;

/**
 * The community step: saves the WhatsApp number if one was given, records that the student
 * opened the community invite, and opens their free lessons.
 */
export async function joinCommunity(_: StartState, form: FormData): Promise<StartState> {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${START_PATH}`);

  const raw = String(form.get("whatsapp") ?? "").trim();
  const bad = checkWhatsapp(raw);
  if (bad) return { whatsapp: bad, value: raw };
  if (raw) {
    // Members may write their own profile (RLS). Create the row if it isn't there yet, then set the number.
    const supabase = await createClient();
    await supabase.from("profiles").upsert({ id: user.id, name: user.name }, { onConflict: "id", ignoreDuplicates: true });
    const { error } = await supabase.from("profiles").update({ whatsapp_number: normaliseWhatsapp(raw) }).eq("id", user.id);
    if (error) console.error("start: save number", error.message);
  }

  if (!(await markCommunityJoined(user.id))) return { error: "We couldn't open your lessons just now. Please try again in a moment.", value: raw };
  productEvent(user.id, "community_joined");
  redirect("/dashboard");
}
