import { redirect } from "next/navigation";
import { whatsappInvite } from "@/lib/community";
import { dashboardContext } from "@/lib/dashboard";
import { START_PATH } from "@/lib/free-course";
import { getStore, loadLearnerState } from "@/lib/learning/store";
import { hasAccess } from "@/lib/membership";
import { visitorCurrency } from "@/lib/server/currency";
import { FreeHome } from "./free-home";
import { DashboardHome, WEEKS } from "./view";

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ password?: string }> }) {
  const { user, sub } = await dashboardContext();
  if (!user) redirect("/login?next=/dashboard");
  if (!hasAccess(sub)) {
    // Not enrolled: the free lessons, once the community step is done.
    if (!user.joined) redirect(START_PATH);
    const [state, currency] = await Promise.all([loadLearnerState(user.id), visitorCurrency()]);
    return <FreeHome name={user.name} state={state} currency={currency} whatsapp={whatsappInvite} />;
  }
  const sp = await searchParams;

  // The heatmap covers 13 weeks, so only that much XP history is read.
  const now = new Date();
  const since = new Date(now.getTime() - (WEEKS * 7 + 1) * 86_400_000).toISOString();
  const [state, events] = await Promise.all([loadLearnerState(user.id), getStore().events(user.id, since)]);
  return <DashboardHome name={user.name} sub={sub!} state={state} events={events} now={now} passwordUpdated={sp.password === "updated"} />;
}
