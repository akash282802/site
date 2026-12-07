import type { PostCategory } from "@/lib/posts";
import { cn } from "@/lib/cn";

const categoryMeta: Record<
  PostCategory,
  { color: string; monogram: string; stat: string; index: string }
> = {
  Research: {
    color: "#c4b5fd",
    monogram: "R",
    stat: "4,800 conversations read",
    index: "01",
  },
  Engineering: {
    color: "#8ad7ff",
    monogram: "E",
    stat: "p95 · 3.8 seconds",
    index: "02",
  },
  Playbook: {
    color: "#cdf76d",
    monogram: "P",
    stat: "4 question shapes",
    index: "03",
  },
  Product: {
    color: "#f2cf8a",
    monogram: "P",
    stat: "100% with evidence",
    index: "04",
  },
};

export function categoryColor(category: PostCategory) {
  return categoryMeta[category].color;
}

export function PostArt({
  category,
  className,
}: {
  category: PostCategory;
  className?: string;
}) {
  const meta = categoryMeta[category];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-line bg-[#0a0d10]",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 75% 75% at 70% 30%, black 10%, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="absolute -right-12 -top-16 size-56 rounded-full blur-[70px]"
        style={{ background: meta.color, opacity: 0.16 }}
      />
      <div className="relative flex h-full min-h-40 flex-col justify-between p-5">
        <div className="flex items-center justify-between">
          <span
            className="font-mono text-[9px] uppercase tracking-[0.16em]"
            style={{ color: meta.color }}
          >
            {category}
          </span>
          <span className="font-mono text-[9px] text-white/25">
            Lumen / {meta.index}
          </span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <span
            className="text-5xl font-semibold leading-none tracking-[-0.05em] sm:text-6xl"
            style={{ color: meta.color, opacity: 0.9 }}
          >
            {meta.monogram}
            <span className="text-white/15">.</span>
          </span>
          <span className="rounded-full border border-white/10 bg-black/30 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.1em] text-white/45 backdrop-blur">
            {meta.stat}
          </span>
        </div>
      </div>
    </div>
  );
}
