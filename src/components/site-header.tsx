"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container, ButtonLink } from "@/components/ui";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/cn";
import { primaryNav } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-line/80 bg-canvas/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container>
        <div className="flex h-[72px] items-center justify-between">
          <div className="flex items-center gap-8">
            <Link
              href="/"
              aria-label="Lumen home"
              className="rounded-md"
              onClick={() => setOpen(false)}
            >
              <Logo />
            </Link>
            <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
              {primaryNav.map((item) => {
                const active = item.href === pathname;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-full px-3.5 py-2 text-[13.5px] transition-colors",
                      active
                        ? "text-ink"
                        : "text-muted hover:bg-white/[0.04] hover:text-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <ButtonLink href="/contact" variant="ghost" size="sm">
              Book a demo
            </ButtonLink>
            <ButtonLink href="/contact" size="sm" arrow>
              Start free
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-white/[0.05] lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {open ? (
        <div
          id="mobile-nav"
          className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-canvas/95 backdrop-blur-xl lg:hidden"
        >
          <Container className="py-6">
            <nav className="flex flex-col" aria-label="Mobile">
              {primaryNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-line/70 py-4 text-lg text-ink transition-colors hover:text-volt"
                >
                  {item.label}
                  <span aria-hidden className="font-mono text-xs text-faint">
                    0{primaryNav.indexOf(item) + 1}
                  </span>
                </Link>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3">
              <ButtonLink
                href="/contact"
                size="lg"
                arrow
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Start free
              </ButtonLink>
              <ButtonLink
                href="/contact"
                variant="secondary"
                size="lg"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Book a demo
              </ButtonLink>
            </div>
            <p className="mt-5 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
              14-day trial · No credit card
            </p>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
