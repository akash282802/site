import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  getPost,
  getRelatedPosts,
  posts,
  type PostBlock,
} from "@/lib/posts";
import { Container } from "@/components/ui";
import { PostCard } from "@/components/post-card";
import { CtaBand } from "@/components/cta-band";
import { categoryColor } from "@/components/post-art";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// A post cannot render until its slug is known, so a blocking navigation is expected.
export const instant = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author.name],
      section: post.category,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

function Block({ block }: { block: PostBlock }) {
  if (block.type === "h2") {
    return <h2>{block.text}</h2>;
  }
  if (block.type === "quote") {
    return <blockquote>{block.text}</blockquote>;
  }
  if (block.type === "list") {
    return (
      <ul>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return <p>{block.text}</p>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  const related = getRelatedPosts(post.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: {
      "@type": "Organization",
      name: "NagarSetu",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        <header className="relative overflow-hidden pb-12 pt-32 sm:pt-36">
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid" />
          <div aria-hidden className="hero-glow" />
          <Container>
            <div className="mx-auto max-w-3xl">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-[12px] text-faint transition-colors hover:text-ink"
              >
                <ArrowLeft className="size-3.5" />
                All posts
              </Link>

              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="flex items-center gap-1.5 rounded-full border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                  <span
                    className="size-1.5 rounded-full"
                    style={{ background: categoryColor(post.category) }}
                  />
                  {post.category}
                </span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                  {post.displayDate}
                </span>
                <span aria-hidden className="text-[10px] text-line-strong">
                  /
                </span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
                  {post.readingTime}
                </span>
              </div>

              <h1 className="mt-5 text-[clamp(2.1rem,5vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-ink">
                {post.title}
              </h1>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-[17px]">
                {post.excerpt}
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                <span
                  className="flex size-10 items-center justify-center rounded-full text-[11px] font-semibold text-canvas"
                  style={{ background: post.author.color }}
                >
                  {post.author.initials}
                </span>
                <div>
                  <p className="text-[13px] font-medium text-ink">
                    {post.author.name}
                  </p>
                  <p className="text-[11px] text-faint">{post.author.role}</p>
                </div>
              </div>
            </div>
          </Container>
        </header>

        <div className="pb-20">
          <Container>
            <div className="mx-auto max-w-3xl">
              <div className="prose-nagarsetu">
                {post.content.map((block, index) => (
                  <Block key={index} block={block} />
                ))}
              </div>

              <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className="flex size-11 items-center justify-center rounded-full text-xs font-semibold text-canvas"
                    style={{ background: post.author.color }}
                  >
                    {post.author.initials}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-ink">
                      Written by {post.author.name}
                    </p>
                    <p className="text-[11.5px] text-faint">
                      {post.author.role} · NagarSetu
                    </p>
                  </div>
                </div>
                <a
                  href="mailto:hello@nagarsetu.in"
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-volt transition-opacity hover:opacity-80"
                >
                  Reply by email
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
          </Container>
        </div>
      </article>

      <section className="border-t border-line py-20">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Keep reading</span>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink">
                More from the blog
              </h2>
            </div>
            <Link
              href="/blog"
              className="hidden items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-ink sm:inline-flex"
            >
              All posts
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((relatedPost) => (
              <PostCard key={relatedPost.slug} post={relatedPost} />
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        eyebrow="See the workflow"
        title="Put these ideas to work."
        description="Walk through the multilingual intake, duplicate merge, and officer dashboard on fictional data — then tell us what a real ward would need."
        primaryLabel="Request a walkthrough"
        secondaryLabel="Browse field notes"
        secondaryHref="/blog"
        note="Academic prototype · Fictional data · MIT Muzaffarpur"
      />
    </>
  );
}
