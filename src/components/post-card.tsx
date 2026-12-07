import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Post } from "@/lib/posts";
import { PostArt, categoryColor } from "@/components/post-art";
import { cn } from "@/lib/cn";

export function PostCard({
  post,
  featured = false,
}: {
  post: Post;
  featured?: boolean;
}) {
  return (
    <article className="h-full">
      <Link
        href={`/blog/${post.slug}`}
        className={cn(
          "group panel panel-hover flex h-full overflow-hidden",
          featured ? "flex-col md:grid md:grid-cols-[1.15fr_0.85fr]" : "flex-col",
        )}
      >
        <div
          className={cn(
            "flex flex-1 flex-col p-6",
            featured && "sm:p-8 md:order-1",
          )}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
              <span
                className="size-1.5 rounded-full"
                style={{ background: categoryColor(post.category) }}
              />
              {post.category}
            </span>
            <span aria-hidden className="text-[10px] text-line-strong">
              /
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

          <h3
            className={cn(
              "mt-4 font-semibold tracking-[-0.03em] text-ink transition-colors group-hover:text-volt",
              featured ? "text-2xl leading-[1.15] sm:text-[1.9rem]" : "text-lg leading-snug",
            )}
          >
            {post.title}
          </h3>
          <p
            className={cn(
              "mt-3 leading-relaxed text-muted",
              featured ? "max-w-md text-sm sm:text-[15px]" : "text-[13px]",
            )}
          >
            {post.excerpt}
          </p>

          <div className="mt-auto flex items-center justify-between gap-4 pt-6">
            <div className="flex items-center gap-2.5">
              <span
                className="flex size-7 items-center justify-center rounded-full text-[9px] font-semibold text-canvas"
                style={{ background: post.author.color }}
              >
                {post.author.initials}
              </span>
              <span className="text-[11px] text-faint">{post.author.name}</span>
            </div>
            <span className="flex size-8 items-center justify-center rounded-full border border-line text-muted transition-all group-hover:border-volt/30 group-hover:bg-volt/10 group-hover:text-volt">
              <ArrowUpRight className="size-3.5" />
            </span>
          </div>
        </div>

        <div
          className={cn(
            "p-2",
            featured ? "md:order-2 md:flex md:h-full md:flex-col" : "",
          )}
        >
          <PostArt
            category={post.category}
            className={cn(
              "h-40 w-full",
              featured ? "sm:h-52 md:h-full md:min-h-64" : "h-40",
            )}
          />
        </div>
      </Link>
    </article>
  );
}
