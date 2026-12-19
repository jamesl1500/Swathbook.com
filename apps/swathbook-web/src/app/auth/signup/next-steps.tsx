"use client";

import { useSearchParams } from "next/navigation";
import { SWATHBOOK_FEE_LABEL } from "@/libs/billing/fees";
import { findTrade, pricingTiers } from "@/libs/marketing/content";

/** What happens after "Create account", so nobody wonders what they're in for. */
export function NextSteps() {
  const params = useSearchParams();
  // Invited crew are joining someone else's business: no link, menu or trial of their own.
  if (params.get("next")?.startsWith("/invite/")) return null;
  const trade = findTrade(params.get("trade") ?? undefined);
  const steps = [
    { title: "Confirm your email", body: "One click, so your link is safe with you." },
    {
      title: "Check your services",
      body: trade && trade.id !== "other" ? `Your ${trade.name.toLowerCase()} menu is filled in. Change any price.` : "Pick your trade and start from a ready-made menu.",
    },
    { title: "Share your link", body: "Live in about five minutes. Text it to your next customer." },
  ];

  return (
    <section aria-labelledby="next-steps" className="mt-8 rounded-[1.25rem] border border-line bg-card p-5">
      <h2 id="next-steps" className="font-bold">
        What happens next
      </h2>
      <ol className="mt-3 space-y-3 text-sm">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-3">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-600 text-xs font-bold text-paper" aria-hidden="true">
              {index + 1}
            </span>
            <span>
              <span className="block font-semibold">{step.title}</span>
              <span className="text-ink-soft">{step.body}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-4 border-t border-line pt-4 text-sm text-ink-soft">
        Free for 7 days. Keep going from {pricingTiers[0].price} a month plus {SWATHBOOK_FEE_LABEL} of customer payments, or do nothing and pay nothing.
      </p>
    </section>
  );
}
