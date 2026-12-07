import type { ReactNode } from "react";
import { Container } from "@/components/ui";
import { cn } from "@/lib/cn";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden pb-14 pt-32 sm:pb-16 sm:pt-40",
        className,
      )}
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid" />
      <div aria-hidden className="hero-glow" />
      <Container>
        <div
          className={cn(
            "flex flex-col gap-5",
            align === "center"
              ? "mx-auto max-w-3xl items-center text-center"
              : "max-w-3xl items-start",
          )}
        >
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="text-[clamp(2.35rem,5.5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-ink">
            {title}
          </h1>
          {description ? (
            <p className="max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-2">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}
