"use client";

import { useMemo, useState } from "react";
import { posts, postCategories, type PostCategory } from "@/lib/posts";
import { PostCard } from "@/components/post-card";
import { cn } from "@/lib/cn";

export function BlogExplorer() {
  const [category, setCategory] = useState<PostCategory | "All">("All");

  const { featured, rest } = useMemo(() => {
    const filtered =
      category === "All"
        ? posts
        : posts.filter((post) => post.category === category);
    if (category !== "All") {
      return { featured: undefined, rest: filtered };
    }
    const first = filtered.find((post) => post.featured) ?? filtered[0];
    return {
      featured: first,
      rest: filtered.filter((post) => post.slug !== first?.slug),
    };
  }, [category]);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const categoryName of postCategories) {
      map.set(
        categoryName,
        categoryName === "All"
          ? posts.length
          : posts.filter((post) => post.category === categoryName).length,
      );
    }
    return map;
  }, []);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {postCategories.map((name) => {
          const active = category === name;
          return (
            <button
              key={name}
              type="button"
              onClick={() => setCategory(name)}
              aria-pressed={active}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12px] transition-colors",
                active
                  ? "border-volt/35 bg-volt/10 text-volt"
                  : "border-line bg-white/[0.02] text-muted hover:border-line-strong hover:text-ink",
              )}
            >
              {name}
              <span
                className={cn(
                  "font-mono text-[9px]",
                  active ? "text-volt/70" : "text-faint",
                )}
              >
                {counts.get(name)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        {featured ? (
          <div className="mb-4">
            <PostCard post={featured} featured />
          </div>
        ) : null}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
