import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";

const stats = [
  { value: "12,000+", label: "teams asking better questions" },
  { value: "38%", label: "faster median resolution time" },
  { value: "3.8s", label: "median time to insight" },
  { value: "99.99%", label: "uptime over the last 12 months" },
];

const testimonials = [
  {
    company: "Northwind",
    quote:
      "We replaced a quarterly survey, a spreadsheet, and two dashboards with one question box. Our CS team now walks into renewals knowing exactly what changed.",
    name: "Maya Chen",
    role: "VP Customer Experience",
    initials: "MC",
    avatar: "#c4b5fd",
    metric: "38% faster resolution",
  },
  {
    company: "Kite",
    quote:
      "The first answer Lumen gave us contradicted our roadmap. It was right. That single question saved us a full quarter of building the wrong thing.",
    name: "Jonas Weber",
    role: "Head of Product",
    initials: "JW",
    avatar: "#8ad7ff",
    metric: "6 weeks saved per quarter",
  },
  {
    company: "Fieldnote",
    quote:
      "I ask Lumen before standup. It surfaces the thing forty customers complained about overnight that no one had tagged yet. That used to take a week.",
    name: "Priya Raman",
    role: "Support Lead",
    initials: "PR",
    avatar: "#cdf76d",
    metric: "4.9/5 CSAT",
  },
];

export function StatsBand() {
  return (
    <section className="border-y border-line bg-white/[0.012]">
      <Container>
        <div className="grid grid-cols-2 divide-x divide-line/70 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={
                index < 2
                  ? "border-b border-line/70 px-4 py-8 text-center lg:border-b-0 lg:px-8 lg:py-12"
                  : "px-4 py-8 text-center lg:px-8 lg:py-12"
              }
            >
              <p className="text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-[11px] leading-snug text-faint sm:text-xs">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Testimonials() {
  return (
    <section id="customers" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Customers"
            title="The teams closest to customers move fastest"
            description="Lumen is where support, product, and success teams go when they need the truth — not another dashboard."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 90}>
              <figure className="panel panel-hover flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-[13px] font-semibold tracking-tight text-ink/70">
                    <span className="flex size-5 items-center justify-center rounded bg-white/[0.06] font-mono text-[9px] text-volt">
                      {testimonial.company.charAt(0)}
                    </span>
                    {testimonial.company}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-volt/80">
                    {testimonial.metric}
                  </span>
                </div>

                <blockquote className="mt-6 flex-1 text-[15px] leading-relaxed text-ink/90">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span
                    className="flex size-9 items-center justify-center rounded-full text-[10px] font-semibold text-canvas"
                    style={{ background: testimonial.avatar }}
                  >
                    {testimonial.initials}
                  </span>
                  <div>
                    <p className="text-[13px] font-medium text-ink">
                      {testimonial.name}
                    </p>
                    <p className="text-[11px] text-faint">{testimonial.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
