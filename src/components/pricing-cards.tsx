import { ArrowUpRight, Sparkles } from "lucide-react";
import { ButtonLink, Check } from "@/components/ui";
import { stages } from "@/lib/pricing";
import { cn } from "@/lib/cn";

export function PricingCards({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="mb-10 flex flex-col items-center gap-2 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
          Prototype → ward pilot → city rollout
        </p>
        <p className="max-w-lg text-[12.5px] leading-relaxed text-faint">
          These are rollout stages, not prices. NagarSetu is an academic
          prototype and has no paid plans.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {stages.map((stage) => (
          <div
            key={stage.name}
            className={cn(
              "relative flex flex-col rounded-2xl border p-6 sm:p-7",
              stage.highlighted
                ? "border-volt/35 bg-gradient-to-b from-volt/[0.07] to-surface"
                : "border-line bg-surface",
            )}
          >
            {stage.highlighted && stage.badge ? (
              <div className="absolute inset-x-0 -top-3 flex justify-center">
                <span className="flex items-center gap-1.5 rounded-full bg-volt px-3 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-volt-ink">
                  <Sparkles className="size-2.5" />
                  {stage.badge}
                </span>
              </div>
            ) : null}

            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-lg font-semibold tracking-tight text-ink">
                {stage.name}
              </h3>
              <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
                {stage.stage}
              </span>
            </div>
            <p className="mt-2 min-h-10 text-[13px] leading-relaxed text-muted">
              {stage.tagline}
            </p>

            <div className="mt-6">
              <p className="text-2xl font-semibold tracking-[-0.03em] text-ink">
                {stage.status}
              </p>
              <p className="mt-1 h-4 font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
                Collaboration stage
              </p>
            </div>

            <ButtonLink
              href={stage.href}
              variant={stage.highlighted ? "primary" : "secondary"}
              className="mt-5 w-full"
              arrow
            >
              {stage.cta}
            </ButtonLink>

            <div className="dot-rule my-6" />

            <ul className="flex flex-col gap-3">
              {stage.features.map((feature) => (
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
                stage.highlighted ? "text-volt/80" : "text-faint",
              )}
            >
              {stage.footerNote}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-2xl border border-line bg-white/[0.02] px-5 py-4 text-center sm:flex-row sm:text-left">
        <p className="text-[13px] text-muted">
          <span className="font-medium text-ink">Research collaboration</span> —
          a ward pilot would be agreed with the partner institution and municipal
          body, with a written data processing arrangement.
        </p>
        <a
          href="/contact"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-volt transition-opacity hover:opacity-80"
        >
          Talk to the team
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </div>
  );
}
