import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "NagarSetu — AI-powered civic grievance redressal",
    template: "%s — NagarSetu",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "civic technology",
    "grievance redressal",
    "multilingual complaints",
    "multimodal AI",
    "geospatial matching",
    "duplicate detection",
    "SLA tracking",
    "smart city",
    "GovTech",
  ],
  authors: [{ name: "NagarSetu project team", url: site.url }],
  creator: "NagarSetu project team",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "NagarSetu — AI-powered civic grievance redressal",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "NagarSetu — AI-powered civic grievance redressal",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#07080a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(GeistSans.variable, GeistMono.variable, "h-full")}
    >
      <body className="min-h-full antialiased">
        <div className="page-ambient flex min-h-dvh flex-col">
          <a
            href="#main"
            className="sr-only z-[60] rounded-full bg-volt px-4 py-2 text-sm font-medium text-volt-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
