import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "New releases, improvements, and fixes from the Lumen team — from Lumen 3.0 to new connectors and enterprise controls.",
  alternates: { canonical: "/changelog" },
};

const releases = [
  {
    version: "3.0",
    date: "12 September 2026",
    tag: "Major release",
    title: "One query layer for every signal",
    summary:
      "Calls, tickets, reviews, community posts, and product events now live in a single query layer. Ask one question and Lumen reads across all of them.",
    items: [
      "Cross-channel answers with a unified evidence pack",
      "Saved answers can now become scheduled alerts in Slack",
      "New comparison mode: churned vs. retained, by theme",
      "2× faster retrieval on workspaces with more than 2M conversations",
    ],
    latest: true,
  },
  {
    version: "2.8",
    date: "21 July 2026",
    tag: "Performance",
    title: "Answers that stream, not wait",
    summary:
      "The answer card now streams evidence and synthesis as they arrive, so you can start reading before the full response completes.",
    items: [
      "Streaming answers with progressive evidence loading",
      "p95 answer latency down to 3.8 seconds",
      "Keyboard-first navigation for Ask Lumen (⌘K / Ctrl+K)",
      "Answer history is now searchable for 12 months on Team",
    ],
  },
  {
    version: "2.6",
    date: "30 May 2026",
    tag: "Product",
    title: "Trust, built into the interface",
    summary:
      "A redesign focused on verifiability: every claim carries its sources, uncertainty is stated plainly, and correcting a theme is one click.",
    items: [
      "Evidence packs on every answer, enforced at the schema level",
      "A dedicated low-signal state instead of false confidence",
      "“This is wrong” corrections routed to a shared review queue",
      "Theme pages now show coverage, volume, and sentiment together",
    ],
  },
  {
    version: "2.4",
    date: "18 March 2026",
    tag: "Security",
    title: "EU data residency, SCIM, and audit exports",
    summary:
      "Enterprise controls for teams with strict data requirements: choose where your data lives and automate access management.",
    items: [
      "EU data residency in Frankfurt, alongside US-East",
      "SCIM 2.0 provisioning for Okta and Entra ID",
      "Audit log export to S3 and Snowflake",
      "Configurable retention from 30 days to 3 years",
    ],
  },
  {
    version: "2.2",
    date: "4 February 2026",
    tag: "Integrations",
    title: "Calls, reviews, and warehouses",
    summary:
      "Four new connectors bring voice and public sentiment into the same picture as your support conversations.",
    items: [
      "Gong and Zoom call transcript connectors",
      "Trustpilot and G2 review connectors",
      "Snowflake reverse-ETL for themes and account scores",
      "Webhook events for new high-risk themes",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <>
      <PageHero
        eyebrow="Changelog"
        title="What we shipped, and why."
        description="Small improvements every week. A few big swings every year. Here is the record."
      >
        <a
          href="mailto:hello@lumen.so?subject=Changelog%20updates"
          className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-[12.5px] text-ink transition-colors hover:bg-white/[0.05]"
        >
          Get updates by email
          <ArrowUpRight className="size-3.5" />
        </a>
      </PageHero>

      <section className="pb-20 sm:pb-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.55fr_1.45fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                Release cadence
              </p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                We ship continuously and write it down monthly. Breaking changes
                are announced at least 30 days in advance.
              </p>
              <div className="mt-6 flex flex-col gap-2 font-mono text-[10.5px] text-faint">
                <span>5 releases · 2026</span>
                <span className="flex items-center gap-2 text-volt">
                  <span className="size-1.5 rounded-full bg-volt" />
                  All systems operational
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
        title="The next release needs your questions."
        description="Start a trial, use the product in anger, and tell us what is missing. Our roadmap still starts with a customer conversation."
        primaryLabel="Start free trial"
        secondaryLabel="Send feedback"
        secondaryHref="/contact"
      />
    </>
  );
}
