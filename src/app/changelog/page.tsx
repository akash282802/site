import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "The NagarSetu build log — multilingual intake, duplicate consolidation, officer dashboard, SLA tracking, and the evaluation harness.",
  alternates: { canonical: "/changelog" },
};

const releases = [
  {
    version: "0.4",
    date: "November 2026",
    tag: "Evaluation",
    title: "Labelled samples and an honest test plan",
    summary:
      "The prototype is consolidated against 285 fictional complaints across ten Patna-area wards, with separate unseen samples reserved for validation.",
    items: [
      "285 labelled sample complaints, including four spam examples",
      "Nearby versus distant duplicate scenarios with known distances",
      "SLA calculations checked against timestamps",
      "Multilingual, invalid-input, and permission test cases",
      "Limitations written into the evaluation, not left implicit",
    ],
    latest: true,
  },
  {
    version: "0.3",
    date: "October 2026",
    tag: "Product",
    title: "Officer dashboard and SLA clock",
    summary:
      "Priority queues, geographic hotspots, ward charts, overdue tickets, and timestamp-based SLA breaches land in one operational view.",
    items: [
      "Triage queue sorted by severity and repeated reports",
      "Map hotspots and ward-level category charts",
      "Department assignment with configurable SLA hours",
      "Citizen status timeline from filed to resolved",
      "Escalation view for overdue and high-severity issues",
    ],
  },
  {
    version: "0.2",
    date: "September 2026",
    tag: "Engineering",
    title: "Multilingual intake and duplicate merge",
    summary:
      "Text, photo, voice, and GPS reports connect to classification, ward matching, and union-find consolidation of nearby duplicates.",
    items: [
      "Hindi, Hinglish, and English intake",
      "Explainable category and 1–3 severity with a short reason",
      "Haversine ward matching against sampled ward centroids",
      "70-metre, seven-day duplicate window with text similarity",
      "Union-find merge that keeps every original report linked",
    ],
  },
  {
    version: "0.1",
    date: "August 2026",
    tag: "Prototype",
    title: "First end-to-end civic workflow",
    summary:
      "A citizen report becomes a ticket with a category, ward, department, deadline, and a unique identifier the citizen can track.",
    items: [
      "Guided complaint intake with follow-up questions",
      "Spam and irrelevant submission rejection",
      "Unique ticket identifier and acknowledgement",
      "Rule-based SLA fallback when a model is uncertain",
      "Initial officer list view for assigned complaints",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <>
      <PageHero
        eyebrow="Changelog"
        title="What we built, and what changed."
        description="The project log: intake, triage, consolidation, dashboard, and evaluation. Small iterations, written down as the prototype moves."
      >
        <a
          href={`mailto:${site.email}?subject=NagarSetu%20project%20updates`}
          className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-[12.5px] text-ink transition-colors hover:bg-white/[0.05]"
        >
          Ask for project updates
          <ArrowUpRight className="size-3.5" />
        </a>
      </PageHero>

      <section className="pb-20 sm:pb-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.55fr_1.45fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                Build cadence
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                The prototype develops in phases: intake and classification
                first, then officer controls, persistence, and evaluation. Each
                milestone keeps the previous workflow reproducible.
              </p>
              <div className="mt-6 flex flex-col gap-2 font-mono text-[10.5px] text-faint">
                <span>4 milestones · 2026</span>
                <span className="flex items-center gap-2 text-volt">
                  <span className="size-1.5 rounded-full bg-volt" />
                  Academic prototype
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {releases.map((release, index) => (
                <Reveal key={release.version} delay={index * 60}>
                  <article className="panel p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-md border border-line bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-ink">
                        v{release.version}
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                        {release.date}
                      </span>
                      {release.latest ? (
                        <span className="rounded-full bg-volt px-2 py-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.12em] text-volt-ink">
                          Latest
                        </span>
                      ) : (
                        <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-faint">
                          {release.tag}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-4 text-xl font-semibold tracking-[-0.025em] text-ink">
                      {release.title}
                    </h2>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                      {release.summary}
                    </p>

                    <ul className="mt-5 grid gap-2 border-t border-line pt-4 sm:grid-cols-2">
                      {release.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[12px] leading-relaxed text-muted"
                        >
                          <span className="mt-[7px] size-1 shrink-0 rounded-full bg-volt/70" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Follow the build"
        title="The next milestone starts with a conversation."
        description="If you work in a ward office, a municipal body, or a civic research group, tell us what the prototype would need to be useful to you."
        primaryLabel="Talk to the team"
        secondaryLabel="Read field notes"
        secondaryHref="/blog"
        note="Academic prototype · Fictional data · MIT Muzaffarpur"
      />
    </>
  );
}
