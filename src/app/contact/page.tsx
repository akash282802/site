import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to the NagarSetu project team about a demo, a ward pilot, academic collaboration, or feedback on the civic grievance prototype.",
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  {
    title: "We reply within two working days",
    body: "Usually sooner. A member of the project team reads the message — not a routing bot.",
  },
  {
    title: "A 20-minute walkthrough",
    body: "We show the multilingual intake, triage queue, duplicate merge, and officer dashboard on fictional data.",
  },
  {
    title: "An honest scope conversation",
    body: "If a ward pilot or academic collaboration makes sense, we map the data, permissions, and evaluation plan — including what is still missing.",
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
                Let&apos;s talk about the bridge.
              </h1>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted sm:text-base">
                Tell us how civic complaints reach your office today, or ask for
                a walkthrough of the prototype. We will show you what works on
                fictional data — and what still needs to be built.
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
                    Within two working days
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-surface p-4 sm:col-span-2">
                  <MapPin className="size-4 text-volt" />
                  <p className="mt-3 text-[11px] uppercase tracking-[0.1em] text-faint">
                    Project location
                  </p>
                  <p className="mt-1 text-[13px] text-ink">{site.institution}</p>
                  <p className="mt-1 text-[11px] text-faint">
                    {site.department} · Muzaffarpur, Bihar
                  </p>
                  <p className="mt-1 text-[11px] text-faint">
                    Monday to Friday, 10am–5pm IST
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
