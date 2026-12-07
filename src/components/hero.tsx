import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Container, ButtonLink } from "@/components/ui";
import { DashboardPreview } from "@/components/dashboard-preview";

const assurances = [
  "Hindi · Hinglish · English",
  "Photo, voice & GPS",
  "Academic prototype",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-14 pt-32 sm:pb-16 sm:pt-40">
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid" />
      <div aria-hidden className="hero-glow" />

      <Container>
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <Link
            href="/#evaluation"
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] py-1 pl-1 pr-3 text-[12px] text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <span className="rounded-full bg-volt/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-volt">
              Prototype
            </span>
            285 sample complaints across 10 Patna wards
            <ArrowUpRight className="size-3 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-volt" />
          </Link>

          <h1 className="mt-7 text-[clamp(2.7rem,7.4vw,5.2rem)] font-semibold leading-[0.99] tracking-[-0.05em] text-ink">
            Every civic complaint.
            <br />
            One <span className="text-volt">clear</span> path.
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted sm:text-[17px]">
            NagarSetu turns a text, voice, or photo report in Hindi, Hinglish, or
            English into a routed, de-duplicated ticket — assigned to a
            department with a deadline citizens can track.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" size="lg" arrow>
              Request a demo
            </ButtonLink>
            <ButtonLink
              href="/#how-it-works"
              variant="secondary"
              size="lg"
            >
              See how it works
            </ButtonLink>
          </div>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {assurances.map((item) => (
              <li
                key={item}
                className="flex items-center gap-1.5 text-[11.5px] text-faint"
              >
                <Check />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 sm:mt-20">
          <DashboardPreview />
        </div>
      </Container>
    </section>
  );
}
