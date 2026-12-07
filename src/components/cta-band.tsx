import { Container, ButtonLink } from "@/components/ui";

export function CtaBand({
  eyebrow = "Your next answer is waiting",
  title = "Stop guessing. Start asking.",
  description = "Bring every customer conversation into one place, then ask the questions that move your roadmap. Ten minutes to set up. A much shorter path to clarity.",
  primaryLabel = "Start free trial",
  secondaryLabel = "Talk to a human",
  secondaryHref = "/contact",
  note = "14-day trial · No credit card · Cancel anytime",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  note?: string;
}) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-grid opacity-60"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-72 w-[36rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/15 blur-[110px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -right-20 size-64 rounded-full bg-lilac/10 blur-[90px]"
          />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="text-3xl font-semibold leading-[1.08] tracking-[-0.04em] text-ink sm:text-5xl">
              {title}
            </h2>
            <p className="max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              {description}
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" size="lg" arrow>
                {primaryLabel}
              </ButtonLink>
              <ButtonLink
                href={secondaryHref}
                variant="secondary"
                size="lg"
                className="bg-canvas/40"
              >
                {secondaryLabel}
              </ButtonLink>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
              {note}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
