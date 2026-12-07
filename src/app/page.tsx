import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/hero";
import { LogoMarquee } from "@/components/logo-marquee";
import {
  FeatureBento,
  HowItWorks,
  Integrations,
} from "@/components/features";
import { StatsBand, Testimonials } from "@/components/social-proof";
import { PricingCards } from "@/components/pricing-cards";
import { FaqList } from "@/components/faq-list";
import { CtaBand } from "@/components/cta-band";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { faqs } from "@/lib/faqs";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const problemStats = [
  { value: "80%", label: "of customer feedback is unstructured text" },
  { value: "6.2", label: "tools the average team checks for answers" },
  { value: "3 wks", label: "to get a straight answer from a data team" },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoMarquee />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <span className="eyebrow">The problem</span>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.6rem]">
                  Your customers are telling you everything.
                  <span className="text-faint"> You just can&apos;t hear it.</span>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div>
                <p className="text-[15px] leading-relaxed text-muted sm:text-base">
                  The answer to your next roadmap decision is already somewhere
                  in a ticket, a call recording, or a two-star review. But it is
                  buried under tags nobody trusts, split across six tools, and
                  locked behind a queue that is always three weeks long.
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
                  Lumen reads all of it, connects the dots, and hands you the
                  answer with the evidence attached — in seconds.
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
      <Integrations />
      <Testimonials />

      <section
        id="pricing"
        className="scroll-mt-24 border-t border-line py-20 sm:py-28"
      >
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Pricing"
              title="Start free. Scale when it pays for itself."
              description="Simple workspace pricing, not a per-answer meter. Every plan includes unlimited questions and the full analysis engine."
            />
          </Reveal>
          <Reveal delay={100}>
            <PricingCards className="mt-10" />
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-line py-20 sm:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <span className="eyebrow">FAQ</span>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-ink sm:text-4xl">
                  Questions, answered.
                </h2>
                <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted">
                  Still curious? We are happy to go deeper.
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-volt transition-opacity hover:opacity-80"
                >
                  Talk to a human
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <FaqList items={faqs.slice(0, 5)} />
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
