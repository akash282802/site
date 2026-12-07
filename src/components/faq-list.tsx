import { Plus } from "lucide-react";
import type { FaqItem } from "@/lib/faqs";
import { cn } from "@/lib/cn";

export function FaqList({
  items,
  openFirst = true,
  className,
}: {
  items: FaqItem[];
  openFirst?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((item, index) => (
        <details
          key={item.question}
          open={openFirst && index === 0}
          className="group"
        >
          <summary className="flex items-center justify-between gap-6 py-5 text-left">
            <span className="text-[15px] font-medium text-ink transition-colors group-hover:text-volt sm:text-base">
              {item.question}
            </span>
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors group-open:border-volt/30 group-open:bg-volt/10 group-open:text-volt">
              <Plus className="faq-plus size-3.5 transition-transform duration-300" />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 pr-10 text-sm leading-relaxed text-muted">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
