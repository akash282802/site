import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  ClipboardCheck,
  GitMerge,
  Languages,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "NagarSetu is an academic project at MIT Muzaffarpur building a multilingual bridge between citizens and municipal grievance redressal. Meet the team and read the story.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Languages,
    title: "Language first",
    body: "A citizen should not need formal English or a ward number to report a problem. Intake starts with the words, voice, or photo a person already has.",
  },
  {
    icon: ClipboardCheck,
    title: "Explain every decision",
    body: "Every category, severity, and rejection carries a short reason. An officer should be able to inspect why the system filed a complaint the way it did.",
  },
  {
    icon: GitMerge,
    title: "Merge the noise, keep the voice",
    body: "Duplicate reports become one issue with a report count, but the original complaints stay linked. Demand stays visible; the queue stays workable.",
  },
  {
    icon: ShieldCheck,
    title: "Honest by design",
    body: "This is a prototype on fictional data. It does not claim a municipal deployment, guaranteed repairs, or measured public impact — and it says so.",
  },
];

const team = [
  {
    name: "Raiyan Hasan",
    role: "Project lead · B.Tech IT",
    bio: "Works on multilingual intake, the conversational agent, and the evaluation plan. Interested in civic technology that survives contact with a real queue.",
    initials: "RH",
    color: "#c4b5fd",
  },
  {
    name: "Akash Chandra Verma",
    role: "Engineering · B.Tech IT",
    bio: "Builds the triage pipeline, duplicate consolidation, SLA calculations, and the officer dashboard. Prefers deterministic rules where a model would be harder to test.",
    initials: "AV",
    color: "#8ad7ff",
  },
  {
    name: "Mr. Amit Kumar",
    role: "Project guide · Dept. of IT",
    bio: "Guides the academic consolidation, testing, and documentation of the prototype, with an emphasis on reproducible evaluation and clearly stated limits.",
    initials: "AK",
    color: "#cdf76d",
  },
];

const timeline = [
  {
    year: "Aug 2026",
    title: "The problem is framed",
    body: "Civic complaints arrive in mixed languages, incomplete locations, and repeated reports. The project sets out to test one integrated intake-to-ticket workflow rather than a chatbot alone.",
  },
  {
    year: "Sep 2026",
    title: "The first end-to-end prototype",
    body: "Text, photo, voice, and GPS intake connect to classification, ward matching, duplicate merge, department assignment, and a citizen ticket identifier.",
  },
  {
    year: "Oct 2026",
    title: "Officer dashboard and SLA clock",
    body: "Priority queues, map hotspots, ward charts, overdue tickets, and timestamp-based SLA breaches land in one operational view for ward officers.",
  },
  {
    year: "Nov 2026",
    title: "Evaluation and honest limits",
    body: "The prototype is consolidated against 285 fictional complaints across ten Patna-area wards, with unseen samples reserved for validation and limitations written into the report.",
  },
];

const projectDetails = [
  { label: "Institution", value: site.institution },
  { label: "Department", value: site.department },
  { label: "Programme", value: "Bachelor of Technology, Information Technology" },
  { label: "Academic year", value: site.academicYear },
  { label: "Project guide", value: "Mr. Amit Kumar" },
  { label: "Focus", value: "GovTech · NLP · multimodal AI · geospatial matching · SLA" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About NagarSetu"
        title={
          <>
            A bridge between citizens and
            <span className="text-volt"> the ward office.</span>
          </>
        }
        description="NagarSetu is an academic project that turns multilingual, multimodal civic complaints into routed, tracked work — without pretending to be a deployed municipal service."
      >
        <div className="flex flex-col items-center gap-2 sm:flex-row">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-volt px-5 py-2.5 text-sm font-medium text-volt-ink transition-colors hover:bg-volt-strong"
          >
            Say hello
            <ArrowUpRight className="size-4" />
          </a>
          <Link
            href="/#platform"
            className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-5 py-2.5 text-sm text-ink transition-colors hover:bg-white/[0.05]"
          >
            See the platform
          </Link>
        </div>
      </PageHero>

      <section className="pb-20 sm:pb-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <span className="eyebrow">Our story</span>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl">
                  We started with one messy complaint.
                </h2>
                <div className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
                  {[
                    { value: "285", label: "fictional samples" },
                    { value: "10", label: "Patna wards" },
                    { value: "3", label: "severity levels" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-surface p-4 text-center">
                      <p className="text-xl font-semibold tracking-[-0.03em] text-ink">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.1em] text-faint">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="prose-nagarsetu max-w-none">
                <p>
                  A drain near a school is overflowing. One resident sends a
                  Hindi voice note. Another attaches a photograph with no
                  location. A third writes in Hinglish that the water has been
                  standing for three days. By the time the reports reach the ward
                  office, they may be three unrelated records with no category, no
                  severity, and no deadline.
                </p>
                <p>
                  That gap is the project. NagarSetu is a multilingual,
                  multimodal civic grievance prototype that combines
                  conversational AI, geospatial matching, and rule-based
                  processing. It reads the report, asks for the missing landmark,
                  finds the nearest ward, merges nearby duplicates, assigns a
                  department, and attaches an SLA clock.
                </p>
                <blockquote>
                  The goal is not a smarter chatbot. It is one traceable ticket
                  that a citizen can follow and an officer can close.
                </blockquote>
                <p>
                  We built the prototype as part of a B.Tech Information
                  Technology project at Muzaffarpur Institute of Technology. The
                  initial demonstration uses fictional data for ten Patna-area
                  wards and configurable department and SLA mappings. It will be
                  evaluated on 285 sample complaints, including four spam
                  examples, with separate unseen samples reserved for validation.
                </p>
                <p>
                  The work is deliberately scoped. It does not integrate with
                  live government systems, guarantee a physical repair, dispatch
                  emergency services, collect payments, or use real citizen data
                  during academic testing. Those boundaries are part of the
                  design, not a footnote.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-white/[0.012] py-20 sm:py-24">
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <span className="eyebrow">What we believe</span>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl">
                Four principles we do not trade away.
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 70}>
                <div className="panel h-full p-6">
                  <span className="flex size-9 items-center justify-center rounded-lg border border-volt/20 bg-volt/10 text-volt">
                    <value.icon className="size-4" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold tracking-[-0.02em] text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {value.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="eyebrow">The team</span>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl">
                  Two students, one guide, one bridge.
                </h2>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-muted">
                Department of Information Technology, MIT Muzaffarpur. Academic
                year {site.academicYear}.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((person, index) => (
              <Reveal key={person.name} delay={(index % 3) * 70}>
                <div className="panel panel-hover h-full p-5">
                  <span
                    className="flex size-12 items-center justify-center rounded-full text-sm font-semibold text-canvas"
                    style={{ background: person.color }}
                  >
                    {person.initials}
                  </span>
                  <h3 className="mt-4 text-[15px] font-semibold text-ink">
                    {person.name}
                  </h3>
                  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-volt/80">
                    {person.role}
                  </p>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">
                    {person.bio}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <span className="eyebrow">Milestones</span>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl">
                  A short history of the build.
                </h2>
              </div>
            </Reveal>
            <div className="flex flex-col">
              {timeline.map((item, index) => (
                <Reveal key={item.year} delay={index * 70}>
                  <div className="grid grid-cols-[72px_1fr] gap-5 border-b border-line py-6 first:pt-0 last:border-b-0">
                    <span className="font-mono text-[11px] leading-relaxed text-volt">
                      {item.year}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold tracking-tight text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <span className="eyebrow">Project details</span>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl">
                The academic context.
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
                NagarSetu is submitted in partial fulfilment of the B.Tech
                Information Technology degree. The prototype, evaluation, and
                documentation are part of the academic work.
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-volt transition-opacity hover:opacity-80"
              >
                {site.email}
                <ArrowUpRight className="size-4" />
              </a>
            </Reveal>
            <Reveal delay={100}>
              <dl className="divide-y divide-line border-y border-line">
                {projectDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="grid gap-1 py-5 sm:grid-cols-[160px_1fr] sm:gap-4"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                      {detail.label}
                    </dt>
                    <dd className="text-[14px] leading-relaxed text-ink">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="Talk to the team"
        title="Ask us anything."
        description="Whether it is a product question, a municipal workflow, or an academic collaboration — we answer our own email and say plainly what the prototype can and cannot do."
        primaryLabel="Get in touch"
        secondaryLabel="Read field notes"
        secondaryHref="/blog"
        note="Academic prototype · Fictional data · MIT Muzaffarpur"
      />
    </>
  );
}
