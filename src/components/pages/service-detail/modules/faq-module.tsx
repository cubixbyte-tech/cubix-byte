import { Eyebrow } from "@/components/ui";
import { Plus } from "lucide-react";

export function ServiceDetailFaq({
  items,
  heading,
}: {
  heading?: [string, string];
  items: [string, string][];
}) {
  return (
    <section className="grid gap-7 lg:grid-cols-[1fr_2fr]">
      {heading ? (
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="typography-h2">
            {heading[0]} <span className="text-primary">{heading[1]}</span>
          </h2>
        </div>
      ) : (
        <h2 className="typography-h3">Before you begin</h2>
      )}
      <div>
        {items.map(([question, answer], i) => (
          <details
            key={question}
            open={!!heading && i === 0}
            className="group border-t border-border-strong"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-semibold hover:underline md:text-lg">
              {question}
              <Plus
                aria-hidden="true"
                className="size-5 shrink-0 text-primary motion-safe:transition-transform duration-normal group-open:rotate-45"
              />
            </summary>
            <p className="typography-body max-w-[65ch] pb-6 text-foreground">
              {answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
