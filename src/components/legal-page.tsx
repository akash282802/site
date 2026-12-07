import { Container } from "@/components/ui";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={title}
        description={`Last updated ${updated}`}
        align="left"
      />

      <section className="pb-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[200px_1fr] lg:gap-16">
            <nav aria-label="On this page" className="hidden lg:block">
              <div className="sticky top-28">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-faint">
                  On this page
                </p>
                <ul className="mt-4 flex flex-col gap-2.5 border-l border-line pl-4">
                  {sections.map((section) => (
                    <li key={section.title}>
                      <a
                        href={`#${slugify(section.title)}`}
                        className="text-[11.5px] leading-snug text-muted transition-colors hover:text-ink"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="max-w-3xl">
              <p className="border-b border-line pb-8 text-[15px] leading-relaxed text-muted">
                {intro}
              </p>

              <div className="prose-nagarsetu mt-8">
                {sections.map((section, index) => (
                  <section
                    key={section.title}
                    id={slugify(section.title)}
                    className="scroll-mt-28"
                  >
                    <h2>
                      <span className="mr-2 font-mono text-[0.65em] font-normal tracking-normal text-volt/70">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {section.title}
                    </h2>
                    {section.paragraphs?.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {section.items ? (
                      <ul>
                        {section.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}
              </div>

              <div className="mt-12 rounded-xl border border-line bg-surface p-5 text-sm text-muted">
                Questions about this document? Email{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-volt underline-offset-2 hover:underline"
                >
                  {site.email}
                </a>{" "}
                and a member of the project team will reply.
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
