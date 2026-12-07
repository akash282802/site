"use client";

import { useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { ButtonLink, Check } from "@/components/ui";
import { plans } from "@/lib/pricing";
import { cn } from "@/lib/cn";

export function PricingCards({ className }: { className?: string }) {
  const [annual, setAnnual] = useState(true);

  return (
    <div className={className}>
      <div className="mb-10 flex flex-col items-center gap-3">
        <div
          className="inline-flex items-center rounded-full border border-line bg-surface p-1"
          role="group"
          aria-label="Billing period"
        >
          <button
            type="button"
            onClick={() => setAnnual(false)}
            aria-pressed={!annual}
            className={cn(
              "rounded-full px-4 py-1.5 text-[13px] transition-colors",
              !annual
                ? "bg-white/[0.08] text-ink"
                : "text-muted hover:text-ink",
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setAnnual(true)}
            aria-pressed={annual}
            className={cn(
              "flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] transition-colors",
              annual
                ? "bg-white/[0.08] text-ink"
                : "text-muted hover:text-ink",
            )}
          >
            Annual
            <span className="rounded-full bg-volt/15 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-volt">
              −20%
            </span>
          </button>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
          Prices in USD · Cancel anytime
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => {
          const price = annual ? plan.annual : plan.monthly;
          return (
            <div
              key={plan.name}
              className={cn(
                "relative flex flex-col rounded-2xl border p-6 sm:p-7",
                plan.highlighted
                  ? "border-volt/35 bg-gradient-to-b from-volt/[0.07] to-surface"
                  : "border-line bg-surface",
              )}
            >
              {plan.highlighted ? (
                <div className="absolute inset-x-0 -top-3 flex justify-center">
                  <span className="flex items-center gap-1.5 rounded-full bg-volt px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-volt-ink">
                    <Sparkles className="size-2.5" />
                    {plan.badge}
                  </span>
                </div>
              ) : null}

              <div className="flex items-baseline justify-between">
                <h3 className="text-lg font-semibold tracking-tight text-ink">
                  {plan.name}
                </h3>
                {plan.name === "Scale" ? (
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-faint">
                    For scale
                  </span>
                ) : null}
              </div>
              <p className="mt-2 min-h-10 text-[13px] leading-relaxed text-muted">
                {plan.tagline}
              </p>

              <div className="mt-6 flex items-end gap-1.5">
                {price === 0 ? (
                  <span className="text-4xl font-semibold tracking-[-0.04em] text-ink">
                    Free
                  </span>
                ) : (
                  <>
                    <span className="text-4xl font-semibold tracking-[-0.04em] text-ink">
                      ${price}
                    </span>
                    <span className="pb-1 text-sm text-faint">/mo</span>
                  </>
                )}
              </div>
              <p className="mt-1 h-4 text-[11px] text-faint">
                {price === 0
                  ? plan.priceNote
                  : annual
                    ? "per workspace, billed annually"
                    : plan.priceNote}
              </p>

              <ButtonLink
                href={plan.href}
                variant={plan.highlighted ? "primary" : "secondary"}
                className="mt-5 w-full"
                arrow
              >
                {plan.cta}
              </ButtonLink>

              <div className="dot-rule my-6" />

              <ul className="flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="mt-0.5" />
                    <span className="text-[13px] leading-snug text-muted">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <p
                className={cn(
                  "mt-auto pt-6 text-center font-mono text-[10px] uppercase tracking-[0.12em]",
                  plan.highlighted ? "text-volt/80" : "text-faint",
                )}
              >
                {plan.footerNote}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-2xl border border-line bg-white/[0.02] px-5 py-4 text-center sm:flex-row sm:text-left">
        <p className="text-[13px] text-muted">
          <span className="font-medium text-ink">Enterprise</span> — custom data
          residency, VPC deployment, and unlimited analysis.
        </p>
        <a
          href="/contact"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-volt transition-opacity hover:opacity-80"
        >
          Talk to sales
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
