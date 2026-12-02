"use client";

import Link from "next/link";
import { useState } from "react";
import { plans, type BillingCycle } from "@/lib/pricing";

export function PricingPlans() {
  const [cycle, setCycle] = useState<BillingCycle>("monthly");

  return (
    <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-10 lg:pb-24" aria-labelledby="plans-title">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="plans-title" className="font-display text-4xl">Choose your starting point.</h2>
          <p className="mt-2 text-sm text-ink/55">Every paid plan includes a 14-day exploration period.</p>
        </div>
        <div className="w-fit rounded-full border border-ink/10 bg-white p-1" aria-label="Billing frequency">
          {(["monthly", "yearly"] as BillingCycle[]).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={cycle === option}
              data-billing-toggle={option}
              className={`rounded-full px-5 py-2.5 text-sm font-bold capitalize transition-colors duration-200 ${cycle === option ? "bg-ink text-white" : "text-ink/55 hover:text-ink"}`}
              onClick={() => setCycle(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 text-sm font-semibold text-moss" aria-live="polite">
        {cycle === "yearly" ? "Yearly billing is selected. Lower per-month rates are shown." : "Monthly billing is selected. Change to yearly for lower per-month rates."}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {plans.map((plan) => (
          <article key={plan.id} data-plan={plan.id} className={`relative flex flex-col rounded-3xl border p-6 ${plan.featured ? "border-moss bg-sage/35" : "border-ink/10 bg-white/65"}`}>
            {plan.featured && <span className="absolute right-5 top-0 -translate-y-1/2 rounded-full bg-moss px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Popular</span>}
            <h3 className="text-xl font-black">{plan.name}</h3>
            <p className="mt-3 min-h-20 text-sm leading-6 text-ink/55">{plan.description}</p>
            <div className="mt-6 flex items-end gap-1.5">
              <span data-price={plan.id} className="font-display text-5xl leading-none">${plan[cycle]}</span>
              <span className="pb-1 text-xs leading-4 text-ink/45">per member<br />per month</span>
            </div>
            <p className="mt-3 min-h-5 text-xs text-ink/45">{plan[cycle] === 0 ? "A genuinely free starting point" : cycle === "yearly" ? "Billed as one yearly payment" : "Billed each month"}</p>
            <ul className="mt-6 space-y-3 border-t border-ink/10 pt-5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm leading-5 text-ink/65">
                  <span className="mt-0.5 text-moss" aria-hidden="true">✓</span>{feature}
                </li>
              ))}
            </ul>
            <Link href={plan.href} className={`${plan.featured ? "button-primary" : "button-secondary"} mt-7 w-full px-3`}>{plan.cta}</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
