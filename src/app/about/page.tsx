import type { Metadata } from "next";
import { ArrowUpRight, Compass, Heart, ShieldCheck, Zap } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CtaBand } from "@/components/cta-band";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Lumen is built by customer support, product, and ML people who believe customer truth should be a five-second answer. Meet the team and read our story.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Compass,
    title: "Evidence over instinct",
    body: "Every answer Lumen gives links back to the exact conversations behind it. Confidence without a receipt is just a guess.",
  },
  {
    icon: Zap,
    title: "Shorten the distance",
    body: "The gap between what a customer says and what a team does about it should be minutes, not quarters. We measure ourselves on that gap.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy is a feature",
    body: "Customer data is intimate. It is encrypted, isolated, and never used to train shared models. That is not negotiable.",
  },
  {
    icon: Heart,
    title: "Build for the frontline",
    body: "The best insight is worthless if the person talking to customers cannot find it. Every decision starts with their workflow.",
  },
];

const team = [
  {
    name: "Maya Chen",
    role: "Co-founder & CEO",
    bio: "Ran CX at Northwind through three redesigns. Believes support is the best research team you already have.",
    initials: "MC",
    color: "#c4b5fd",
  },
  {
    name: "Dmitri Sokolov",
    role: "Co-founder & CTO",
    bio: "Previously ML infrastructure at Stripe. Obsessed with making retrieval feel instantaneous and boring.",
    initials: "DS",
    color: "#8ad7ff",
  },
  {
    name: "Jonas Weber",
    role: "Head of Product",
    bio: "Led product at Kite. Joined after Lumen told him his roadmap was wrong — and was right.",
    initials: "JW",
    color: "#cdf76d",
  },
  {
    name: "Priya Raman",
    role: "Head of Customer",
    bio: "Former support lead at Fieldnote. Answers the hard questions before standup.",
    initials: "PR",
    color: "#f2cf8a",
  },
  {
    name: "Amara Okafor",
    role: "Design Director",
    bio: "Designs interfaces that get out of the way. Previously at Figma and Arc.",
    initials: "AO",
    color: "#f0a1a1",
  },
  {
    name: "Lucas Ferreira",
    role: "Head of Security",
    bio: "Keeps customer data safe. Has read more DPAs than novels, and has opinions about both.",
    initials: "LF",
    color: "#a7f3d0",
  },
  {
    name: "Hana Sato",
    role: "Engineering Lead",
    bio: "Builds the ingestion pipeline that swallows three years of history without breaking a sweat.",
    initials: "HS",
    color: "#c4b5fd",
  },
  {
    name: "Noah Williams",
    role: "Head of Growth",
    bio: "Turns curious teams into customers. Formerly a support agent, so he reads every ticket.",
    initials: "NW",
    color: "#8ad7ff",
  },
];

const timeline = [
  {
    year: "2023",
    title: "A support queue becomes a company",
    body: "Maya and Dmitri start Lumen after a hacky internal tool answers a churn question in four seconds instead of three weeks.",
  },
  {
    year: "2024",
    title: "Public launch",
    body: "Lumen opens to every team. The first hundred customers are support leads who forward it to their product orgs.",
  },
  {
    year: "2025",
    title: "Trust at scale",
    body: "SOC 2 Type II, EU data residency, and SSO ship. Lumen crosses 5,000 teams and opens the Amsterdam office.",
  },
  {
    year: "2026",
    title: "One place for every signal",
    body: "Lumen 3.0 unifies calls, tickets, reviews, and product events into a single query layer. Over 12,000 teams now ask daily.",
  },
];

const openings = [
  { title: "Senior Product Engineer", location: "San Francisco / Remote" },
  { title: "ML Research Engineer, Retrieval", location: "Remote (EU)" },
  { title: "Customer Insights Lead", location: "Amsterdam" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Lumen"
        title={
          <>
            Customer truth should be a
            <span className="text-volt"> five-second answer.</span>
          </>
        }
        description="Not a quarterly report. Not a three-week data request. Not a dashboard nobody opens. We build the shortest path between what customers say and what teams do next."
      >
        <div className="flex flex-col items-center gap-2 sm:flex-row">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-volt px-5 py-2.5 text-sm font-medium text-volt-ink transition-colors hover:bg-volt-strong"
          >
            Say hello
            <ArrowUpRight className="size-4" />
          </a>
          <a
            href="#careers"
            className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-5 py-2.5 text-sm text-ink transition-colors hover:bg-white/[0.05]"
          >
            See open roles
          </a>
        </div>
      </PageHero>

      <section className="pb-20 sm:pb-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <span className="eyebrow">Our story</span>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl">
                  We were the team with too many tickets and no answers.
                </h2>
                <div className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
                  {[
                    { value: "2023", label: "Founded" },
                    { value: "46", label: "People" },
                    { value: "12k", label: "Teams" },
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
              <div className="prose-lumen max-w-none">
                <p>
                  Lumen started inside a support team. We had thousands of
                  conversations every week and no reliable way to answer a
                  simple question: <strong>what are customers actually
                  struggling with?</strong> We had tags nobody trusted, a
                  survey that arrived a quarter too late, and a data team with a
                  three-week backlog.
                </p>
                <p>
                  So we built a scrappy internal tool. It read every ticket,
                  call, and review, grouped what it found, and answered
                  questions with links to the source. The first answer it gave
                  contradicted our roadmap. It took forty seconds. We shipped
                  the other thing instead — and churn in that segment dropped
                  18% the next quarter.
                </p>
                <blockquote>
                  The problem was never a lack of data. It was the distance
                  between the customer and the decision.
                </blockquote>
                <p>
                  Today Lumen is used by more than 12,000 teams in 40 countries.
                  We are still a small company on purpose: close to customers,
                  opinionated about craft, and allergic to dashboards that
                  nobody opens.
                </p>
                <p>
                  We are headquartered in San Francisco with a second home in
                  Amsterdam, and we hire people who have sat close to the
                  customer — support leads, researchers, engineers who have
                  carried a pager.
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
                  Small team. Close to customers. Good at this.
                </h2>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-muted">
                Forty-six people across San Francisco and Amsterdam, plus a
                handful of very opinionated remote folks.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((person, index) => (
              <Reveal key={person.name} delay={(index % 4) * 60}>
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
                  A short history of getting closer.
                </h2>
              </div>
            </Reveal>
            <div className="flex flex-col">
              {timeline.map((item, index) => (
                <Reveal key={item.year} delay={index * 70}>
                  <div className="grid grid-cols-[64px_1fr] gap-5 border-b border-line py-6 first:pt-0 last:border-b-0">
                    <span className="font-mono text-xs text-volt">{item.year}</span>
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

      <section id="careers" className="scroll-mt-24 py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <span className="eyebrow">Careers</span>
              <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl">
                Come shorten the distance with us.
              </h2>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
                We are hiring people who care about the last mile between a
                customer&apos;s words and a decision. Remote-friendly, visa
                support, and a real commitment to focus time.
              </p>
              <a
                href="mailto:careers@lumen.so"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-volt transition-opacity hover:opacity-80"
              >
                careers@lumen.so
                <ArrowUpRight className="size-4" />
              </a>
            </Reveal>
            <Reveal delay={100}>
              <div className="divide-y divide-line border-y border-line">
                {openings.map((role) => (
                  <a
                    key={role.title}
                    href="mailto:careers@lumen.so"
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <div>
                      <h3 className="text-[15px] font-medium text-ink transition-colors group-hover:text-volt">
                        {role.title}
                      </h3>
                      <p className="mt-1 text-[11.5px] text-faint">
                        {role.location}
                      </p>
                    </div>
                    <ArrowUpRight className="size-4 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-volt" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Ask us anything."
        description="Whether it is a product question, a security review, or you just want to compare notes on customer research — we answer our own email."
        primaryLabel="Get in touch"
        secondaryLabel="Read the blog"
        secondaryHref="/blog"
      />
    </>
  );
}
