import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { BlogExplorer } from "@/components/blog-explorer";
import { CtaBand } from "@/components/cta-band";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Field notes",
  description:
    "Essays and build notes from the NagarSetu team on multilingual intake, civic triage, duplicate consolidation, and honest evaluation.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="NagarSetu field notes"
        title="Notes on building a civic bridge."
        description="Essays on multilingual complaints, explainable triage, geospatial matching, and the unglamorous work of turning reports into work someone can close."
      />

      <section className="pb-20 sm:pb-24">
        <Container>
          <BlogExplorer />
        </Container>
      </section>

      <CtaBand
        eyebrow="From notes to workflow"
        title="Reading is good. Seeing it is better."
        description="Walk through the multilingual intake, duplicate merge, and officer dashboard on fictional data — then tell us what a real ward would need."
        primaryLabel="Request a walkthrough"
        secondaryLabel="Talk to the team"
        note="Academic prototype · Fictional data · MIT Muzaffarpur"
      />
    </>
  );
}
