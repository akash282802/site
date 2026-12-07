import {
  ArrowUpRight,
  BellRing,
  Gauge,
  Lock,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Zap,
} from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";

function ChatMock() {
  return (
    <div className="mt-6 space-y-2.5 rounded-xl border border-line bg-canvas/70 p-3">
      <div className="flex items-start gap-2">
        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[8px] font-semibold text-ink">
          MC
        </span>
        <p className="rounded-lg rounded-tl-sm border border-line bg-white/[0.03] px-2.5 py-1.5 text-[11px] text-muted">
          What did enterprise customers ask for most last quarter?
        </p>
      </div>
      <div className="flex items-start gap-2">
        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-volt text-volt-ink">
          <Sparkles className="size-2.5" />
        </span>
        <div className="rounded-lg rounded-tl-sm border border-volt/20 bg-volt/[0.06] px-2.5 py-2">
          <p className="text-[11px] leading-relaxed text-ink">
            SSO and audit logs — 42 mentions across 9 accounts, up 3.1× from Q4.
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            {["SSO", "Audit logs", "Permissions"].map((tag) => (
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
    </div>
  );
}

function SentimentGauge() {
  return (
    <div className="mt-5 flex items-center gap-5">
      <div className="relative">
        <svg viewBox="0 0 120 70" className="w-32" aria-hidden>
          <path
            d="M10 62a50 50 0 0 1 100 0"
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M10 62a50 50 0 0 1 100 0"
            fill="none"
            stroke="var(--color-volt)"
            strokeWidth="9"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="78 100"
          />
        </svg>
        <div className="absolute inset-x-0 bottom-0 text-center">
          <p className="text-2xl font-semibold tracking-tight text-ink">78</p>
          <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
            positive
          </p>
        </div>
      </div>
      <div className="space-y-2 text-[11px]">
        {[
          { label: "Positive", value: "78%", color: "bg-volt" },
          { label: "Neutral", value: "14%", color: "bg-white/25" },
          { label: "Negative", value: "8%", color: "bg-[#f0a1a1]" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span className={`size-1.5 rounded-full ${item.color}`} />
            <span className="w-14 text-muted">{item.label}</span>
            <span className="font-mono text-faint">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const channels = [
  "Zendesk",
  "Intercom",
  "Front",
  "Gong",
  "Slack",
  "Salesforce",
  "G2",
  "App Store",
];

const integrations = [
  { name: "Zendesk", tag: "Support", letter: "Z" },
  { name: "Intercom", tag: "Support", letter: "I" },
  { name: "Front", tag: "Support", letter: "F" },
  { name: "Gong", tag: "Calls", letter: "G" },
  { name: "Zoom", tag: "Calls", letter: "Z" },
  { name: "Slack", tag: "Alerts", letter: "S" },
  { name: "Salesforce", tag: "CRM", letter: "S" },
  { name: "HubSpot", tag: "CRM", letter: "H" },
  { name: "G2", tag: "Reviews", letter: "G" },
  { name: "Trustpilot", tag: "Reviews", letter: "T" },
  { name: "Jira", tag: "Product", letter: "J" },
  { name: "Linear", tag: "Product", letter: "L" },
  { name: "Discord", tag: "Community", letter: "D" },
  { name: "App Store", tag: "Reviews", letter: "A" },
  { name: "Segment", tag: "Events", letter: "S" },
  { name: "Snowflake", tag: "Warehouse", letter: "S" },
];

const roles = ["Support", "Product", "Customer success", "Leadership", "Data"];

export function FeatureBento() {
  return (
    <section id="product" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="The product"
            title="Everything you need to hear your customers"
            description="One workspace that turns scattered feedback into a shared, searchable picture of what customers actually need."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-6">
          <Reveal className="lg:col-span-4" delay={0}>
            <article className="panel panel-hover flex h-full flex-col overflow-hidden p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-lg border border-volt/20 bg-volt/10 text-volt">
                  <Sparkles className="size-4" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                  Ask Lumen
                </span>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.025em] text-ink">
                Ask in plain English. Get an answer with receipts.
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                No query builder, no dashboards to maintain. Every answer links
                back to the exact conversations it came from.
              </p>
              <ChatMock />
            </article>
          </Reveal>

          <Reveal className="lg:col-span-2" delay={80}>
            <article className="panel panel-hover flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-sky">
                  <MessagesSquare className="size-4" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                  Unified inbox
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">
                Every channel, one thread
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Tickets, calls, reviews, and community posts collapse into a
                single timeline per customer.
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                {channels.map((channel) => (
                  <span
                    key={channel}
                    className="rounded-full border border-line bg-white/[0.02] px-2.5 py-1 text-[10px] text-muted"
                  >
                    {channel}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-2" delay={0}>
            <article className="panel panel-hover flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-volt">
                  <Gauge className="size-4" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                  Sentiment
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">
                Sentiment that means something
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Scored per conversation, account, and theme — not a single
                meaningless average.
              </p>
              <SentimentGauge />
            </article>
          </Reveal>

          <Reveal className="lg:col-span-2" delay={80}>
            <article className="panel panel-hover flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-[#f2cf8a]">
                  <BellRing className="size-4" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                  Alerts
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">
                Know before the renewal call
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Lumen watches for risk signals and pings the right person in
                Slack.
              </p>
              <div className="mt-auto space-y-2 pt-5">
                <div className="rounded-lg border border-line bg-canvas/60 p-2.5">
                  <div className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-[#f0a1a1]" />
                    <p className="text-[10.5px] font-medium text-ink">
                      Renewal risk · Northwind
                    </p>
                    <span className="ml-auto font-mono text-[8px] text-faint">
                      2m
                    </span>
                  </div>
                  <p className="mt-1 pl-3.5 text-[9.5px] text-faint">
                    3 new negative mentions in the last 24h
                  </p>
                </div>
                <div className="rounded-lg border border-volt/20 bg-volt/[0.05] p-2.5">
                  <div className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-volt" />
                    <p className="text-[10.5px] font-medium text-ink">
                      Sent to #cs-alerts
                    </p>
                    <span className="ml-auto font-mono text-[8px] text-volt">
                      Slack
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-2" delay={160}>
            <article className="panel panel-hover flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-lg border border-line bg-white/[0.03] text-lilac">
                  <UsersRound className="size-4" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                  Collaboration
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">
                Built for the whole team
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Share a live answer instead of forwarding a screenshot. Everyone
                sees the same evidence.
              </p>
              <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                {roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-line bg-white/[0.02] px-2.5 py-1 text-[10px] text-muted"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={80}>
            <article className="panel flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-volt/20 bg-volt/10 text-volt">
                  <ShieldCheck className="size-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold tracking-tight text-ink">
                    Enterprise-ready from day one
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Your data stays yours. Encrypted, isolated, and never used to
                    train shared models.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 sm:justify-end">
                {["SOC 2 Type II", "GDPR", "SSO / SAML", "US + EU residency"].map(
                  (badge) => (
                    <span
                      key={badge}
                      className="flex items-center gap-1.5 rounded-full border border-line bg-white/[0.02] px-3 py-1.5 text-[11px] text-muted"
                    >
                      <Lock className="size-3 text-faint" />
                      {badge}
                    </span>
                  ),
                )}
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
    title: "Connect your sources",
    body: "Plug in support, calls, reviews, and CRM with read-only keys. We backfill up to three years of history in minutes.",
    meta: "10 minutes · 25+ native integrations",
    icon: Zap,
  },
  {
    number: "02",
    title: "Ask what you actually need",
    body: "Type a question the way you'd ask a teammate. Lumen reads across every channel and shows the evidence behind each answer.",
    meta: "No SQL · No dashboards to maintain",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Turn answers into action",
    body: "Share a live link, set an alert, or push a theme into Jira, Linear, or Slack. Close the loop with the customers who told you.",
    meta: "Slack · Jira · Linear · API",
    icon: ArrowUpRight,
  },
];

export function HowItWorks() {
  return (
    <section className="border-y border-line bg-white/[0.012] py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow">How it works</span>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl">
                From &ldquo;I think&rdquo; to &ldquo;I know&rdquo; in three
                steps.
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
                No warehouse migration. No six-week implementation. Most teams
                ask their first real question before their coffee gets cold.
              </p>
              <div className="mt-8 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["#c4b5fd", "#8ad7ff", "#cdf76d"].map((color, index) => (
                    <span
                      key={color}
                      className="flex size-8 items-center justify-center rounded-full border-2 border-canvas text-[9px] font-semibold text-canvas"
                      style={{ background: color }}
                    >
                      {["MC", "JW", "PR"][index]}
                    </span>
                  ))}
                </div>
                <p className="text-xs leading-snug text-faint">
                  <span className="font-medium text-muted">2,300+ teams</span>
                  <br />
                  onboarded this year
                </p>
              </div>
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

export function Integrations() {
  return (
    <section id="integrations" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <Reveal>
            <span className="eyebrow">Integrations</span>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl">
              Plugs into the tools you already pay for.
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
              Read-only by default. Connect once and Lumen keeps everything in
              sync — including data from before you signed up.
            </p>
            <a
              href="/contact"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-volt transition-opacity hover:opacity-80"
            >
              Request an integration
              <ArrowUpRight className="size-4" />
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {integrations.map((integration) => (
                <div
                  key={integration.name}
                  className="group flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-3 transition-colors hover:border-line-strong hover:bg-white/[0.03]"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-line bg-white/[0.03] font-mono text-[10px] text-muted transition-colors group-hover:text-volt">
                    {integration.letter}
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="truncate text-[11.5px] font-medium text-ink">
                      {integration.name}
                    </p>
                    <p className="truncate text-[9.5px] text-faint">
                      {integration.tag}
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
