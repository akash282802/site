import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";

const stats = [
  { value: "285", label: "sample complaints in the test set" },
  { value: "10", label: "Patna-area wards mapped" },
  { value: "7 days", label: "window for merging duplicates" },
  { value: "3", label: "severity levels, not one flat queue" },
];

const audiences = [
  {
    label: "Citizens",
    metric: "3 languages",
    quote:
      "Report once in Hindi, Hinglish, or English. Add a photo, a voice note, and a location — then follow the same ticket until it closes.",
    name: "Citizen experience",
    role: "Text · voice · photo · GPS",
    initials: "C",
    avatar: "#c4b5fd",
  },
  {
    label: "Ward officers",
    metric: "1 merged queue",
    quote:
      "Fourteen duplicate drain reports become one issue with a count. Hotspots, breaches, and overdue tickets sit in the same view before the morning meeting.",
    name: "Officer workspace",
    role: "Priority queue · map · SLA clock",
    initials: "WO",
    avatar: "#8ad7ff",
  },
  {
    label: "Department heads",
    metric: "SLA on every issue",
    quote:
      "Every issue carries a department, a deadline, and a running clock. Ward charts show where workload is piling up — and what actually got closed.",
    name: "Operations view",
    role: "Ward charts · escalation · closures",
    initials: "DH",
    avatar: "#cdf76d",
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

export function WhoItServes() {
  return (
    <section id="impact" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Who it serves"
            title="One bridge, three points of view"
            description="Citizens need acknowledgement. Officers need prioritisation. Departments need accountability. The same ticket serves all three."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {audiences.map((audience, index) => (
            <Reveal key={audience.label} delay={index * 90}>
              <figure className="panel panel-hover flex h-full flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-[13px] font-semibold tracking-tight text-ink/70">
                    <span className="flex size-5 items-center justify-center rounded bg-white/[0.06] font-mono text-[9px] text-volt">
                      {audience.label.charAt(0)}
                    </span>
                    {audience.label}
                  </span>
                  <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-volt/80">
                    {audience.metric}
                  </span>
                </div>

                <blockquote className="mt-6 flex-1 text-[15px] leading-relaxed text-ink/90">
                  {audience.quote}
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span
                    className="flex size-9 items-center justify-center rounded-full text-[10px] font-semibold text-canvas"
                    style={{ background: audience.avatar }}
                  >
                    {audience.initials}
                  </span>
                  <div>
                    <p className="text-[13px] font-medium text-ink">
                      {audience.name}
                    </p>
                    <p className="text-[11px] text-faint">{audience.role}</p>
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
