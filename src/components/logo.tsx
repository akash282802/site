import { cn } from "@/lib/cn";

export function Logo({
  className,
  markOnly = false,
}: {
  className?: string;
  markOnly?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 28 28"
        className="size-7 shrink-0"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="28" height="28" rx="8.5" fill="var(--color-volt)" />
        <g
          fill="none"
          stroke="var(--color-volt-ink)"
          strokeWidth="1.9"
          strokeLinecap="round"
        >
          <path d="M5 18.4h18" />
          <path d="M7.2 18.4c0-5.5 3-8.9 6.8-8.9s6.8 3.4 6.8 8.9" />
          <path d="M9 18.4v4.4" />
          <path d="M19 18.4v4.4" />
          <path d="M14 9.6v8.8" strokeWidth="1.4" />
        </g>
      </svg>
      {markOnly ? null : (
        <span className="text-[18.5px] font-semibold tracking-[-0.045em] text-ink">
          NagarSetu
        </span>
      )}
    </span>
  );
}
