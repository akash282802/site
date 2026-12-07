import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Minus } from "lucide-react";
import { Hero } from "@/components/hero";
import { LogoMarquee } from "@/components/logo-marquee";
import {
  FeatureBento,
  HowItWorks,
  Technology,
} from "@/components/features";
import { StatsBand, WhoItServes } from "@/components/social-proof";
import { FaqList } from "@/components/faq-list";
import { CtaBand } from "@/components/cta-band";
import { Check, Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import type { FaqItem } from "@/lib/faqs";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const problemStats = [
  { value: "4", label: "input modes — text, voice, photo, location" },
  { value: "3", label: "severity levels instead of one flat queue" },
  { value: "70 m", label: "radius for merging nearby reports" },
];

const scope = [
  {
    title: "In the prototype",
    tone: "in" as const,
    items: [
      "Multilingual intake in Hindi, Hinglish, and English",
      "Text, photo, live voice, GPS, and WhatsApp channels",
      "Explainable category, severity, and spam rejection",
      "Ward matching and nearby duplicate consolidation",
      "Department assignment with SLA deadlines",
      "Citizen ticket timeline and officer dashboard",
    ],
  },
  {
    title: "How it is evaluated",
    tone: "in" as const,
    items: [
      "285 labelled sample complaints, including four spam cases",
      "Separate unseen samples reserved for validation",
      "Multilingual, invalid-input, and permission tests",
      "Nearby versus distant duplicate scenarios",
      "SLA calculations checked against timestamps",
      "Accuracy reported honestly, without real-world claims",
    ],
  },
  {
    title: "Not in scope",
    tone: "out" as const,
    items: [
      "Direct integration with live government systems",
      "Guaranteed physical repair or emergency dispatch",
      "Payments or collection of real citizen data in testing",
      "Production officer authentication and rate limiting",
      "Claims of municipal deployment or measured public impact",
    ],
  },
];

const homeFaqs: FaqItem[] = [
  {
    question: "Which languages can I report a complaint in?",
    answer:
      "NagarSetu accepts Hindi, Hinglish, and English. You can type a description, attach a photograph, send a voice note, or share a GPS location. If a model is uncertain, a keyword-rule fallback keeps the classification deterministic rather than guessing silently.",
  },
  {
    question: "How does NagarSetu avoid duplicate complaints?",
    answer:
      "Reports in the same category within 70 metres and seven days are compared for text similarity. A union-find pass merges matching reports into one issue, so fourteen drain complaints become a single work item with a report count that still reflects demand.",
  },
  {
    question: "How is a department and deadline chosen?",
    answer:
      "Each category and ward maps to a responsible department and an SLA policy. The triage engine assigns the SLA hours from that mapping and computes breaches from timestamps. Severity and repeated reports move an issue up the priority queue.",
  },
  {
    question: "Can a citizen track the complaint?",
    answer:
      "Yes. Every valid submission returns a unique ticket identifier and an acknowledgement. The status timeline — filed, assigned, in progress, resolved — is updated by officers and shown on the same ticket, so citizens do not have to call the ward office for an update.",
  },
  {
    question: "Is NagarSetu deployed with a real municipality?",
    answer:
      "No. This is an academic prototype demonstrated on fictional data for ten Patna-area wards. It does not connect to live government systems, guarantee a physical repair, or use real citizen data during testing. The synopsis states these limits explicitly.",
  },
  {
    question: "What about privacy and officer access?",
    answer:
      "Server-side validation and role-scoped tools control complaint operations. Production authentication, rate limiting, accessibility checks, and a full privacy review are planned before any public use. Academic testing stays on the curated fictional dataset.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoMarquee />

      <section id="problem" className="scroll-mt-24 py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <span className="eyebrow">The problem</span>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.6rem]">
                  A drain is reported in three languages.
                  <span className="text-faint">
                    {" "}
                    It still becomes three tickets.
                  </span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div>
                <p className="text-[15px] leading-relaxed text-muted sm:text-base">
                  A flooded drain arrives as a Hindi voice note, an English photo,
                  and a neighbour&apos;s message with no landmark. Each one lands
                  without a ward, a category, or a deadline. Duplicate reports
                  inflate the backlog while a standing hazard waits behind
                  routine maintenance.
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
                  NagarSetu reads the report, asks for what is missing, finds the
                  nearest ward, merges nearby duplicates, and files one ticket
                  with a department and an SLA clock attached.
                </p>

                <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
                  {problemStats.map((stat) => (
                    <div key={stat.value} className="bg-surface p-5">
                      <dt className="text-2xl font-semibold tracking-[-0.03em] text-ink">
                        {stat.value}
                      </dt>
                      <dd className="mt-1.5 text-[11.5px] leading-snug text-faint">
                        {stat.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <FeatureBento />
      <HowItWorks />
      <StatsBand />
      <Technology />
      <WhoItServes />

      <section
        id="evaluation"
        className="scroll-mt-24 border-t border-line py-20 sm:py-28"
      >
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Scope & evaluation"
              title="What the prototype proves — and what it does not."
              description="NagarSetu is an academic prototype evaluated on fictional data, not a deployed municipal service. The boundaries are part of the design."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {scope.map((group, index) => (
              <Reveal key={group.title} delay={index * 90}>
                <article className="panel flex h-full flex-col p-6">
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">
                    {group.title}
                  </h3>
                  <ul className="mt-5 flex flex-col gap-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted"
                      >
                        {group.tone === "in" ? (
                          <Check className="mt-0.5" />
                        ) : (
                          <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border border-line bg-white/[0.02] text-faint">
                            <Minus className="size-2.5" />
                          </span>
                        )}
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-6 flex flex-col gap-2 rounded-xl border border-line bg-surface p-4 text-[12px] leading-relaxed text-faint sm:flex-row sm:items-center sm:gap-4">
              <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-volt/80">
                Test data
              </span>
              285 complaints across 10 Patna-area wards, including four spam
              examples. Unseen samples are held back for validation.
            </div>
          </Reveal>
        </Container>
      </section>

      <section
        id="faq"
        className="scroll-mt-24 border-t border-line py-20 sm:py-28"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <span className="eyebrow">FAQ</span>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl">
                  Questions from citizens and officers.
                </h2>
                <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted">
                  How the prototype handles language, duplicates, deadlines, and
                  the honest limits of a test build.
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-volt transition-opacity hover:opacity-80"
                >
                  Talk to the team
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <FaqList items={homeFaqs} />
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="See the bridge in action"
        title="One ticket from report to resolution."
        description="Walk through the multilingual intake, the triage queue, and the officer dashboard with the team that built NagarSetu."
        primaryLabel="Request a demo"
        secondaryLabel="Contact the team"
        note="Academic prototype · Fictional data · MIT Muzaffarpur"
      />
    </>
  );
}
