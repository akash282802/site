import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to the Lumen team about your customer data, a demo, security review, or pricing. We reply within one business day.",
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  {
    title: "We reply within one business day",
    body: "Usually within a few hours. A real person who knows the product, not a routing bot.",
  },
  {
    title: "A 20-minute working session",
    body: "We look at your sources and pick two or three questions worth answering first. No deck.",
  },
  {
    title: "A trial workspace on your data",
    body: "Your own history, your own questions, usually live the same day. Then you decide.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
        <div aria-hidden className="absolute inset-0 -z-10 bg-grid" />
        <div aria-hidden className="hero-glow" />
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <span className="eyebrow">Contact</span>
              <h1 className="mt-4 text-[clamp(2.35rem,5.5vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-ink">
                Let&apos;s find your answer.
              </h1>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted sm:text-base">
                Tell us what you are trying to understand. We will show you
                exactly how Lumen would answer it — with your data, not a canned
                demo.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href={`mailto:${site.email}`}
                  className="group rounded-xl border border-line bg-surface p-4 transition-colors hover:border-line-strong"
                >
                  <Mail className="size-4 text-volt" />
                  <p className="mt-3 text-[11px] uppercase tracking-[0.1em] text-faint">
                    Email
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[13px] text-ink">
                    {site.email}
                    <ArrowUpRight className="size-3 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </p>
                </a>
                <div className="rounded-xl border border-line bg-surface p-4">
                  <Clock className="size-4 text-volt" />
                  <p className="mt-3 text-[11px] uppercase tracking-[0.1em] text-faint">
                    Response time
                  </p>
                  <p className="mt-1 text-[13px] text-ink">
                    Under one business day
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-surface p-4 sm:col-span-2">
                  <MapPin className="size-4 text-volt" />
                  <p className="mt-3 text-[11px] uppercase tracking-[0.1em] text-faint">
                    Offices
                  </p>
                  <p className="mt-1 text-[13px] text-ink">
                    San Francisco · Amsterdam
                  </p>
                  <p className="mt-1 text-[11px] text-faint">
                    9am–6pm PT, Monday to Friday
                  </p>
                </div>
              </div>

              <div className="mt-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  What happens next
                </p>
                <ol className="mt-4 space-y-4">
                  {nextSteps.map((step, index) => (
                    <li key={step.title} className="flex gap-3.5">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-line font-mono text-[10px] text-volt">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-[13px] font-medium text-ink">
                          {step.title}
                        </p>
                        <p className="mt-0.5 max-w-sm text-[12px] leading-relaxed text-faint">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
