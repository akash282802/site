import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container, ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
};

const links = [
  { label: "Home", href: "/" },
  { label: "Product", href: "/#product" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pb-28 pt-40">
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid" />
      <div aria-hidden className="hero-glow" />
      <Container>
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-volt">
            404
          </span>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-ink sm:text-6xl">
            This page went dark.
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-muted">
            The link may be old, the page may have moved, or a customer
            conversation may have taken an unexpected turn. Let&apos;s get you
            back to a useful question.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/" size="lg" arrow>
              Back to home
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Contact support
            </ButtonLink>
          </div>

          <nav
            aria-label="Helpful links"
            className="mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-line pt-8"
          >
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group inline-flex items-center gap-1 text-[12.5px] text-muted transition-colors hover:text-ink"
              >
                {link.label}
                <ArrowRight className="size-3 text-faint transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </nav>

          <Link
            href="/blog"
            className="mt-8 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-faint transition-colors hover:text-muted"
          >
            <ArrowLeft className="size-3" />
            Or browse the blog
          </Link>
        </div>
      </Container>
    </section>
  );
}
