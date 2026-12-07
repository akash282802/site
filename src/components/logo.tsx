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
        <g fill="var(--color-volt-ink)">
          <rect x="6.4" y="15" width="3.4" height="7.2" rx="1.7" />
          <rect x="12.3" y="10.4" width="3.4" height="11.8" rx="1.7" />
          <rect x="18.2" y="5.8" width="3.4" height="16.4" rx="1.7" />
        </g>
      </svg>
      {markOnly ? null : (
        <span className="text-[19px] font-semibold tracking-[-0.045em] text-ink">
          lumen
        </span>
      )}
    </span>
  );
}
