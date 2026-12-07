import {
  ArrowUpRight,
  Camera,
  ClipboardCheck,
  Clock,
  GitMerge,
  Languages,
  MapPin,
  Mic,
  Route,
  Sparkles,
  Ticket,
} from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { techStack } from "@/lib/site";

function IntakeMock() {
  return (
    <div className="mt-6 space-y-2.5 rounded-xl border border-line bg-canvas/70 p-3">
      <div className="flex items-start gap-2">
        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[8px] font-semibold text-ink">
          RS
        </span>
        <div className="rounded-lg rounded-tl-sm border border-line bg-white/[0.03] px-2.5 py-2">
          <p className="text-[11px] leading-relaxed text-muted">
            सड़क पर पानी भर गया है, Ward 12 ke paas
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full border border-line bg-white/[0.02] px-2 py-0.5 text-[8.5px] text-muted">
              <Camera className="size-2.5 text-volt" />
              drain.jpg
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-line bg-white/[0.02] px-2 py-0.5 text-[8.5px] text-muted">
              <MapPin className="size-2.5 text-volt" />
              25.5941, 85.1376
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-start gap-2">
        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-volt text-volt-ink">
          <Sparkles className="size-2.5" />
        </span>
        <div className="rounded-lg rounded-tl-sm border border-volt/20 bg-volt/[0.06] px-2.5 py-2">
          <p className="text-[11px] leading-relaxed text-ink">
            Drainage overflow logged near Rajendra Nagar. Which landmark is
            closest?
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            {["Near school", "Near market", "Use my location"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-volt/20 bg-volt/[0.08] px-1.5 py-0.5 font-mono text-[8px] text-volt"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-1.5 border-t border-line/70 pt-2.5">
        <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
          Filed as
        </span>
        {["Drainage", "Severity 3", "Ward 12", "NS-4821"].map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-line bg-white/[0.02] px-1.5 py-0.5 font-mono text-[8px] text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function DuplicateMock() {
  return (
    <div className="mt-auto pt-5">
      <div className="rounded-lg border border-line bg-canvas/60 p-3">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[11px] font-medium text-ink">
            Drain overflow · Ward 12
          </p>
          <span className="shrink-0 rounded-full bg-volt/15 px-2 py-0.5 font-mono text-[9px] text-volt">
            14 reports
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {["NS-4821", "NS-4822", "NS-4830", "+11"].map((ticket) => (
            <span
              key={ticket}
              className="rounded border border-line bg-white/[0.02] px-1.5 py-0.5 font-mono text-[8px] text-faint"
            >
              {ticket}
            </span>
          ))}
        </div>
        <p className="mt-2.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-faint">
          70 m radius · 7-day window · union-find
        </p>
      </div>
    </div>
  );
}

function SeverityMeter() {
  return (
    <div className="mt-auto pt-5">
      <div className="flex items-end justify-between gap-2">
        <div>
          <p className="text-2xl font-semibold tracking-tight text-ink">
            Severity 3
          </p>
          <p className="mt-1 text-[9.5px] text-faint">
            standing water · school route
          </p>
        </div>
        <span className="rounded-full bg-[#f0a1a1]/15 px-2 py-0.5 text-[9px] font-medium text-[#f0a1a1]">
          Urgent
        </span>
      </div>
      <div className="mt-4 flex gap-1.5">
        <span className="h-1.5 flex-1 rounded-full bg-volt/30" />
        <span className="h-1.5 flex-1 rounded-full bg-[#f2cf8a]/50" />
        <span className="h-1.5 flex-1 rounded-full bg-[#f0a1a1]" />
      </div>
      <div className="mt-2 flex justify-between font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
        <span>Low</span>
        <span>Routine</span>
        <span>Urgent</span>
      </div>
      <p className="mt-3 border-t border-line/70 pt-2.5 text-[9.5px] leading-relaxed text-faint">
        Reason: standing water near a school route plus 14 duplicate reports.
      </p>
    </div>
  );
}

const routes = [
  { dept: "Sanitation", sla: "12h" },
  { dept: "PWD · Roads", sla: "24h" },
  { dept: "Streetlight cell", sla: "8h" },
];

function SlaMock() {
  return (
    <div className="mt-auto space-y-1.5 pt-5">
      {routes.map((route) => (
        <div
          key={route.dept}
          className="flex items-center gap-2 rounded-lg border border-line bg-canvas/60 px-2.5 py-2"
        >
          <span className="size-1.5 rounded-full bg-volt/60" />
          <span className="text-[10.5px] text-muted">{route.dept}</span>
          <span className="ml-auto font-mono text-[9px] text-faint">
            {route.sla} SLA
          </span>
        </div>
      ))}
      <p className="pt-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-faint">
        Breach detected from timestamps
      </p>
    </div>
  );
}

const hotspots = [
  { label: "Ward 12 · Rajendra Nagar", value: "14 reports", tone: "bg-[#f0a1a1]" },
  { label: "Ward 4 · Kankarbagh", value: "9 reports", tone: "bg-[#f2cf8a]" },
  { label: "Ward 7 · Patliputra", value: "7 reports", tone: "bg-[#f2cf8a]" },
];

function QueueMock() {
  return (
    <div className="mt-auto space-y-2 pt-5">
      {hotspots.map((spot) => (
        <div
          key={spot.label}
          className="flex items-center gap-2.5 rounded-lg border border-line bg-canvas/60 px-2.5 py-2"
        >
          <span className={`size-1.5 rounded-full ${spot.tone}`} />
          <span className="truncate text-[10.5px] font-medium text-ink">
            {spot.label}
          </span>
          <span className="ml-auto shrink-0 font-mono text-[8.5px] text-faint">
            {spot.value}
          </span>
        </div>
      ))}
      <p className="pt-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-faint">
        Map + ward charts + escalation
      </p>
    </div>
  );
}

export function FeatureBento() {
  return (
    <section id="platform" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="The platform"
            title="From a photo on the street to a tracked ticket"
            description="One workflow that turns multilingual, multimodal complaints into clean municipal work orders — with the evidence kept alongside every decision."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-6">
          <Reveal className="lg:col-span-4" delay={0}>
            <article className="panel panel-hover flex h-full flex-col overflow-hidden p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-lg border border-volt/20 bg-volt/10 text-volt">
                  <Mic className="size-4" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                  Multimodal intake
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.025em] text-ink">
                Type it, say it, or photograph it.
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                Citizens report in Hindi, Hinglish, or English. The agent asks
                only for the landmark or detail that is missing, then files the
                complaint with a category, severity, and ward.
              </p>
              <IntakeMock />
            </article>
          </Reveal>

          <Reveal className="lg:col-span-2" delay={80}>
            <article className="panel panel-hover flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-sky">
                  <GitMerge className="size-4" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                  Duplicate consolidation
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">
                Fourteen reports, one issue
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Reports within 70 metres, seven days, and similar text collapse
                into a single issue — with a report count that reflects demand.
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-faint">
                The original reports are linked, not deleted, so officers can
                still read every citizen&apos;s words.
              </p>
              <DuplicateMock />
            </article>
          </Reveal>

          <Reveal className="lg:col-span-2" delay={0}>
            <article className="panel panel-hover flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-volt">
                  <ClipboardCheck className="size-4" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                  Explainable triage
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">
                Severity with a reason
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Every complaint gets a category, a 1–3 severity, and a short
                explanation. Irrelevant and spam submissions are rejected.
              </p>
              <SeverityMeter />
            </article>
          </Reveal>

          <Reveal className="lg:col-span-2" delay={80}>
            <article className="panel panel-hover flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-[#f2cf8a]">
                  <Clock className="size-4" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                  Routing + SLA
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">
                A department and a deadline
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Ward and department mappings attach an SLA. Breaches are
                calculated from timestamps, not guessed from a dashboard.
              </p>
              <SlaMock />
            </article>
          </Reveal>

          <Reveal className="lg:col-span-2" delay={160}>
            <article className="panel panel-hover flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-lilac">
                  <MapPin className="size-4" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                  Officer dashboard
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">
                Urgency before arrival order
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Priority queues, geographic hotspots, ward charts, and overdue
                tickets sit in one operational view.
              </p>
              <QueueMock />
            </article>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={80}>
            <article className="panel flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-volt/20 bg-volt/10 text-volt">
                  <Ticket className="size-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold tracking-tight text-ink">
                    A receipt for every citizen
                  </h3>
                  <p className="mt-1 max-w-xl text-sm text-muted">
                    A unique ticket ID, an acknowledgement, and a status
                    timeline — so nobody has to call the ward office to ask what
                    happened.
                  </p>
                </div>
              </div>
              <div className="w-full shrink-0 rounded-xl border border-line bg-canvas/60 p-3 sm:w-72">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-faint">
                    Ticket
                  </span>
                  <span className="rounded-full bg-volt/10 px-2 py-0.5 font-mono text-[9px] text-volt">
                    In progress
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-[11px] text-ink">
                  NS-2026-04821
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1">
                  {["Filed", "Assigned", "In progress"].map((step) => (
                    <span
                      key={step}
                      className="rounded-full border border-volt/20 bg-volt/[0.06] px-1.5 py-0.5 text-[8px] text-volt"
                    >
                      {step}
                    </span>
                  ))}
                  <span className="rounded-full border border-line px-1.5 py-0.5 text-[8px] text-faint">
                    Resolved
                  </span>
                </div>
                <p className="mt-2 text-[9px] text-faint">
                  Sanitation · SLA due in 11h
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

const steps = [
  {
    number: "01",
    title: "Report in your language",
    body: "Text, voice, photo, or GPS — in Hindi, Hinglish, or English. The agent asks a follow-up only when a detail needed for routing is missing.",
    meta: "Text · Voice · Photo · Location",
    icon: Languages,
  },
  {
    number: "02",
    title: "Triage with a reason",
    body: "The complaint is classified, scored 1–3 for severity, matched to the nearest ward, and checked against nearby reports from the last seven days.",
    meta: "Category · Severity · Ward · Duplicates",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Assign, track, close",
    body: "A department and an SLA deadline are attached. Officers update the queue; the citizen follows the same ticket from acknowledgement to resolution.",
    meta: "Department · SLA · Ticket timeline",
    icon: Route,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 border-y border-line bg-white/[0.012] py-20 sm:py-28"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow">How it works</span>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl">
                From a photo on the street to a closed ticket.
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
                No new app for citizens, no spreadsheet for officers. One ticket
                carries the whole story — language, location, duplicates, and
                deadline included.
              </p>
              <dl className="mt-8 grid max-w-sm grid-cols-3 gap-3">
                {[
                  { value: "285", label: "test reports" },
                  { value: "10", label: "Patna wards" },
                  { value: "70 m", label: "merge radius" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-line bg-white/[0.02] px-3 py-3"
                  >
                    <dt className="text-lg font-semibold tracking-[-0.03em] text-ink">
                      {stat.value}
                    </dt>
                    <dd className="mt-0.5 text-[10px] leading-snug text-faint">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className="relative">
            <div aria-hidden className="step-rail absolute left-5 top-4 bottom-16 w-px" />
            <div className="flex flex-col gap-10">
              {steps.map((step, index) => (
                <Reveal key={step.number} delay={index * 90}>
                  <div className="relative flex gap-5 sm:gap-6">
                    <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-canvas font-mono text-[11px] text-volt">
                      {step.number}
                    </span>
                    <div className="pt-0.5">
                      <div className="flex items-center gap-2">
                        <step.icon className="size-4 text-volt" />
                        <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                        {step.body}
                      </p>
                      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                        {step.meta}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Technology() {
  return (
    <section id="stack" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <Reveal>
            <span className="eyebrow">Technology</span>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl">
              A modern stack, chosen for the prototype.
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
              Next.js, LangGraph, Gemini, MongoDB, and Leaflet share one source
              of truth — so the agent, the map, and the SLA clock stay in sync.
            </p>
            <a
              href="/contact"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-volt transition-opacity hover:opacity-80"
            >
              Talk about the build
              <ArrowUpRight className="size-4" />
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {techStack.map((item) => (
                <div
                  key={item.name}
                  className="group flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-3 transition-colors hover:border-line-strong hover:bg-white/[0.03]"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-line bg-white/[0.03] font-mono text-[9px] text-muted transition-colors group-hover:text-volt">
                    {item.abbr}
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="truncate text-[11.5px] font-medium text-ink">
                      {item.name}
                    </p>
                    <p className="truncate text-[9.5px] text-faint">
                      {item.tag}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
