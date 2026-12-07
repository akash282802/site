import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { BlogExplorer } from "@/components/blog-explorer";
import { CtaBand } from "@/components/cta-band";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Essays and field notes from the Lumen team on customer research, AI analytics, support operations, and building products people trust.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="The Lumen blog"
        title="Notes on listening at scale."
        description="Essays on customer research, AI that earns trust, and the unglamorous work of turning conversations into decisions."
      />

      <section className="pb-20 sm:pb-24">
        <Container>
          <BlogExplorer />
        </Container>
      </section>

      <CtaBand
        title="Reading is good. Asking is better."
        description="Put your own customer conversations in front of Lumen and ask the question your next roadmap depends on."
        primaryLabel="Start free trial"
        secondaryLabel="Book a walkthrough"
      />
    </>
  );
}
