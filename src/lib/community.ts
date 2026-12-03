import "server-only";
import { adminConfigured, createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

/**
 * The Stynark WhatsApp community invite. Every student joins it: free students on the step that
 * opens the free lessons (/start), paying members after checkout (/welcome). Server-only on
 * purpose: site.ts ships to every visitor's browser, so the link lives here and is only rendered
 * on signed-in pages. WHATSAPP_INVITE_URL overrides it; the old public variable still works.
 */
export const whatsappInvite =
  process.env.WHATSAPP_INVITE_URL || process.env.NEXT_PUBLIC_WHATSAPP_INVITE_URL || "https://chat.whatsapp.com/Kvs4bhjMYC0KNmvF3mYESn";

/**
 * Record that a student did the community step, so the free lessons open for them. WhatsApp
 * can't tell us who really joined a group, so this records the tap on the invite; the owner
 * sees the actual members in WhatsApp. Stored in the account's app metadata, which only the
 * secret key can write, then the session is refreshed so the next page already sees it.
 */
export async function markCommunityJoined(userId: string): Promise<boolean> {
  if (!adminConfigured()) return false;
  const { error } = await createAdminClient().auth.admin.updateUserById(userId, { app_metadata: { community_joined_at: new Date().toISOString() } });
  if (error) {
    console.error("community step", error.message);
    return false;
  }
  const { error: refresh } = await (await createClient()).auth.refreshSession();
  if (refresh) console.error("community step refresh", refresh.message);
  return !refresh;
}
