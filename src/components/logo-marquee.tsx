import { trustLogos } from "@/lib/site";

const marks: Record<string, string> = {
  Northwind: "✳",
  Kite: "◆",
  Fieldnote: "●",
  Arc: "◠",
  Ode: "◇",
  Parallel: "∥",
  Harbor: "⬡",
  Sundial: "☀",
};

export function LogoMarquee() {
  const logos = [...trustLogos, ...trustLogos];

  return (
    <div className="border-y border-line/80 bg-white/[0.012] py-6">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <p className="mb-6 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
          Trusted by customer teams at
        </p>
        <div className="marquee">
          <div className="marquee-track items-center gap-14 pr-14 sm:gap-20 sm:pr-20">
            {logos.map((name, index) => (
              <span
                key={`${name}-${index}`}
                className="flex shrink-0 items-center gap-2.5 text-[15px] font-medium tracking-tight text-ink/55 transition-colors hover:text-ink/85"
              >
                <span aria-hidden className="text-[13px] text-volt/60">
                  {marks[name]}
                </span>
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
