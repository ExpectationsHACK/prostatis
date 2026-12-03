import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { btn, size } from "@/components/ui";
import { hueClass } from "@/lib/hues";
import { priceLabel } from "@/lib/pricing";
import { visitorCurrency } from "@/lib/server/currency";
import { plans } from "@/lib/site";

// What each track adds, in a few words a phone screen can hold. Each line is taught in the track.
const points: Record<(typeof plans)[number]["id"], string[]> = {
  fast_track: ["The full business website, live on the internet", "Landing pages, bookings, an online store and a web app", "Getting found on Google and your portfolio", "Pricing, pitching, delivering and getting paid"],
  main_track: ["Everything in the Fast Track", "Full SEO and Google Maps", "Automations and AI agents on WhatsApp and websites", "Finding, winning and keeping clients"],
};

/**
 * The two ways to unlock the course, side by side (stacked on phones): price in the visitor's
 * currency (the same country check checkout uses), what each track adds, and one button each.
 * `only` limits it to the Main Track, for lessons the Fast Track doesn't include.
 */
export async function UnlockOptions({ only }: { only?: "main_track" }) {
  const currency = await visitorCurrency();
  const list = plans.filter((p) => !only || p.id === only);
  return (
    <div>
      <div className={"grid gap-4 " + (list.length > 1 ? "sm:grid-cols-2" : "")}>
        {list.map((p) => {
          const main = p.id === "main_track";
          return (
            <div key={p.id} className={`ink-block flex flex-col p-5 ${main ? hueClass.blue.wash : "bg-card"}`}>
              <div className="flex items-center justify-between gap-2">
                <p className="display text-[20px] text-ink">{p.name}</p>
                <span className={`label rounded-full px-2 py-0.5 ${main ? "bg-card text-hue-blue" : "bg-brand-wash text-brand-text"}`}>{p.period}</span>
              </div>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
                <span className="display text-[30px] leading-none text-ink">{priceLabel(p, currency)}</span>
                <span className="text-[13px] text-muted">once · lifetime access</span>
              </p>
              <ul className="mt-4 space-y-2">
                {points[p.id].map((x) => (
                  <li key={x} className="flex gap-2 text-[14.5px] leading-snug text-ink">
                    <Check className={`mt-0.5 size-4 shrink-0 ${main ? "text-hue-blue" : "text-success"}`} strokeWidth={3} aria-hidden /> {x}
                  </li>
                ))}
              </ul>
              <Link href={`/checkout/${p.id}`} className={`${main ? btn.accent : btn.primary} ${size.lg} mt-5 w-full`}>
                Unlock the {p.name} <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-center text-[13px] text-muted">Pay once. Your progress, XP and badges carry over.</p>
    </div>
  );
}
