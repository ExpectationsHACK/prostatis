"use client";

import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { useActionState, useState } from "react";
import { FieldError } from "@/components/status";
import { btn, input, size } from "@/components/ui";
import { joinCommunity, type StartState } from "./actions";

/**
 * Join first, then continue: the lessons button appears once the invite has been opened (in a
 * new tab, so this page is still here when the student comes back from WhatsApp).
 */
export function JoinStep({ invite, askNumber }: { invite: string; askNumber: boolean }) {
  const [opened, setOpened] = useState(false);
  const [state, action, pending] = useActionState<StartState, FormData>(joinCommunity, undefined);

  return (
    <form action={action} className="space-y-4">
      {askNumber && (
        <div>
          <label htmlFor="st-wa" className="text-[14px] font-semibold text-ink">
            Your WhatsApp number <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="st-wa"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="0803 123 4567"
            defaultValue={state?.value}
            aria-invalid={state?.whatsapp ? true : undefined}
            aria-describedby={state?.whatsapp ? "st-wa-err" : "st-wa-hint"}
            className={input + " mt-1.5"}
          />
          <p id="st-wa-hint" className="mt-1.5 text-[13px] text-muted">So the Stynark team can help you if you get stuck. Never shared.</p>
          <FieldError id="st-wa-err" message={state?.whatsapp} />
        </div>
      )}

      <a
        href={invite}
        target="_blank"
        rel="noopener"
        onClick={() => setOpened(true)}
        className={`${opened ? btn.secondary : btn.primary} ${size.lg} w-full`}
      >
        {opened ? <Check className="size-5" strokeWidth={3} aria-hidden /> : <MessageCircle className="size-5" aria-hidden />}
        {opened ? "Open the group again" : "Join the WhatsApp group"}
      </a>

      {opened ? (
        <div className="space-y-2">
          <button type="submit" disabled={pending} className={`${btn.primary} ${size.lg} w-full disabled:opacity-60`}>
            {pending ? "Opening your lessons…" : "I've joined: open my free lessons"} {!pending && <ArrowRight className="size-5" aria-hidden />}
          </button>
          <p className="text-center text-[13px] text-muted" aria-live="polite">
            Tapped <span className="font-semibold text-ink">Join group</span> in WhatsApp? Then you&apos;re in.
          </p>
        </div>
      ) : (
        <p className="text-center text-[13px] text-muted">WhatsApp opens in the app or a new tab. Join, then come back here.</p>
      )}
      {state?.error && (
        <p role="alert" className="rounded-[12px] border border-danger/30 bg-[#fdecea] px-3.5 py-2.5 text-[14px] text-danger">
          {state.error}
        </p>
      )}
    </form>
  );
}
