import { techStack } from "@/lib/site";

export function LogoMarquee() {
  const items = [...techStack, ...techStack];

  return (
    <div className="border-y border-line/80 bg-white/[0.012] py-6">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <p className="mb-6 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
          Built with a modern, open stack
        </p>
        <div className="marquee">
          <div className="marquee-track items-center gap-14 pr-14 sm:gap-20 sm:pr-20">
            {items.map((item, index) => (
              <span
                key={`${item.name}-${index}`}
                className="flex shrink-0 items-center gap-2.5 text-[15px] font-medium tracking-tight text-ink/55 transition-colors hover:text-ink/85"
              >
                <span aria-hidden className="size-1.5 rounded-full bg-volt/60" />
                {item.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
