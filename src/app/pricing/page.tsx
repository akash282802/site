import type { Metadata } from "next";
import { Fragment } from "react";
import { Check, Minus } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { PricingCards } from "@/components/pricing-cards";
import { FaqList } from "@/components/faq-list";
import { CtaBand } from "@/components/cta-band";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { comparison } from "@/lib/pricing";
import { pricingFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple workspace pricing for customer intelligence. Start free, then choose Team or Scale. Every plan includes unlimited questions and the full analysis engine.",
  alternates: { canonical: "/pricing" },
};

const included = [
  "Unlimited questions",
  "SOC 2 Type II",
  "No per-answer fees",
  "Cancel anytime",
];

function Cell({ value }: { value: string | boolean }) {
  if (value === true) {
    return <Check className="mx-auto size-4" />;
  }
  if (value === false) {
    return <Minus className="mx-auto size-4 text-white/15" />;
  }
  return <span className="text-[12.5px] text-muted">{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Pricing that rewards clarity, not confusion."
        description="One flat workspace price. Unlimited questions. Every plan includes the full analysis engine — no per-answer meters, no surprise overages."
      >
        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {included.map((item) => (
            <li
              key={item}
              className="flex items-center gap-1.5 text-[11.5px] text-faint"
            >
              <Check className="size-4" />
              {item}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="pb-20 sm:pb-24">
        <Container>
          <PricingCards />
        </Container>
      </section>

      <section className="border-y border-line bg-white/[0.012] py-20 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Compare plans"
              title="Every detail, side by side"
              description="Start small and move up when the questions get bigger. You can change plans at any time."
            />
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-line bg-surface">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <caption className="sr-only">
                  Feature comparison across Starter, Team, and Scale plans
                </caption>
                <thead>
                  <tr className="border-b border-line">
                    <th
                      scope="col"
                      className="w-[38%] px-5 py-4 text-[11px] font-medium uppercase tracking-[0.12em] text-faint"
                    >
                      Features
                    </th>
                    {[
                      { name: "Starter", note: "$0" },
                      { name: "Team", note: "from $199/mo" },
                      { name: "Scale", note: "from $599/mo" },
                    ].map((plan) => (
                      <th
                        key={plan.name}
                        scope="col"
                        className="px-5 py-4 text-center"
                      >
                        <span className="block text-sm font-semibold text-ink">
                          {plan.name}
                        </span>
                        <span className="mt-0.5 block font-mono text-[9.5px] text-faint">
                          {plan.note}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((group) => (
                    <Fragment key={group.title}>
                      <tr className="bg-white/[0.02]">
                        <th
                          scope="rowgroup"
                          colSpan={4}
                          className="px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-volt/80"
                        >
                          {group.title}
                        </th>
                      </tr>
                      {group.rows.map((row) => (
                        <tr
                          key={`${group.title}-${row.label}`}
                          className="border-t border-line/70"
                        >
                          <th
                            scope="row"
                            className="px-5 py-3.5 text-left text-[12.5px] font-normal text-muted"
                          >
                            {row.label}
                          </th>
                          <td className="px-5 py-3.5 text-center">
                            <Cell value={row.starter} />
                          </td>
                          <td className="bg-volt/[0.025] px-5 py-3.5 text-center">
                            <Cell value={row.team} />
                          </td>
                          <td className="px-5 py-3.5 text-center">
                            <Cell value={row.scale} />
                          </td>
                        </tr>
                      ))}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <p className="mt-4 text-center text-[11.5px] text-faint">
            Need something custom?{" "}
            <a
              href="/contact"
              className="text-volt underline-offset-2 hover:underline"
            >
              Talk to our team
            </a>{" "}
            about Enterprise pricing.
          </p>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <div>
                <span className="eyebrow">Billing FAQ</span>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl">
                  The fine print, minus the fine print.
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <FaqList items={pricingFaqs} />
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Try it on your own data."
        description="Connect a source, ask a real question, and see the answer with receipts. The trial is free and setup takes minutes."
        secondaryLabel="Compare with sales"
      />
    </>
  );
}
