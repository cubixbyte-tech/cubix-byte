import type { ReactNode } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type FaqItem = { question: string; answer: string };

/** Native FAQ disclosures with a desktop heading that sticks within the section. */
export function FaqSection({
  heading,
  items,
  className,
  id,
  labelledBy,
  openFirst = false,
}: {
  heading: ReactNode;
  items: readonly FaqItem[];
  className?: string;
  id?: string;
  labelledBy?: string;
  openFirst?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("grid gap-7 lg:grid-cols-[1fr_2fr]", className)}>
      <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">{heading}</div>
      <div className="min-w-0 border-b border-border-strong">
        {items.map(({ question, answer }, index) => (
          <details key={question} open={openFirst && index === 0} className="group border-t border-border-strong">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-xs py-5 font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring md:text-lg [&::-webkit-details-marker]:hidden">
              <span>{question}</span>
              <Plus aria-hidden="true" className="size-5 shrink-0 text-primary motion-safe:transition-transform duration-normal group-open:rotate-45" />
            </summary>
            <p className="typography-body max-w-[65ch] pb-6 text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
