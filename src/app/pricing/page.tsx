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
import { pilotFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Pilot & rollout",
  description:
    "How NagarSetu could move from an academic prototype to a supervised ward pilot and, later, a city rollout. No paid plans — the prototype is a research project.",
  alternates: { canonical: "/pricing" },
};

const included = [
  "Academic prototype",
  "Fictional test data",
  "No paid plans",
  "Open to collaboration",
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

export default function RolloutPage() {
  return (
    <>
      <PageHero
        eyebrow="Pilot & rollout"
        title="A ward pilot before a city rollout."
        description="NagarSetu is an academic prototype today. This page describes the path a municipal partner would follow — and the work that still has to happen before public use."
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
              eyebrow="Compare stages"
              title="What changes at each stage"
              description="The prototype demonstrates a workflow. A pilot adds real reference data and supervised officers. A city rollout adds production governance and integration."
            />
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-line bg-surface">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <caption className="sr-only">
                  Capability comparison across prototype, ward pilot, and city
                  rollout stages
                </caption>
                <thead>
                  <tr className="border-b border-line">
                    <th
                      scope="col"
                      className="w-[34%] px-5 py-4 text-[11px] font-medium uppercase tracking-[0.12em] text-faint"
                    >
                      Capability
                    </th>
                    {[
                      { name: "Prototype", note: "now" },
                      { name: "Ward pilot", note: "proposed" },
                      { name: "City rollout", note: "later" },
                    ].map((stage) => (
                      <th
                        key={stage.name}
                        scope="col"
                        className="px-5 py-4 text-center"
                      >
                        <span className="block text-sm font-semibold text-ink">
                          {stage.name}
                        </span>
                        <span className="mt-0.5 block font-mono text-[9.5px] text-faint">
                          {stage.note}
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
                            <Cell value={row.prototype} />
                          </td>
                          <td className="bg-volt/[0.025] px-5 py-3.5 text-center">
                            <Cell value={row.pilot} />
                          </td>
                          <td className="px-5 py-3.5 text-center">
                            <Cell value={row.city} />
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
            Want to discuss a supervised pilot?{" "}
            <a
              href="/contact"
              className="text-volt underline-offset-2 hover:underline"
            >
              Talk to the project team
            </a>
            .
          </p>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <div>
                <span className="eyebrow">Pilot FAQ</span>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl">
                  The honest version, before the deck.
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <FaqList items={pilotFaqs} />
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Start with a conversation"
        title="Bring a ward's real workflow."
        description="Tell us how complaints reach your office today. We will show you the prototype on fictional data, then map the gaps honestly."
        primaryLabel="Talk to the team"
        secondaryLabel="Read the scope"
        secondaryHref="/#evaluation"
        note="Academic prototype · Fictional data · MIT Muzaffarpur"
      />
    </>
  );
}
