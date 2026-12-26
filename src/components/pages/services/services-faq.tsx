import { Plus } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { questions } from "@/content/services/overview";
export function ServicesFaq() {
  return (
    <section
      id="faq"
      className="grid scroll-mt-24 gap-6 pt-16 lg:grid-cols-[2fr_3fr]"
    >
      <div>
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="typography-h3 mb-8 text-balance">
          Choosing a service partner
        </h2>
      </div>
      <div>
        {questions.map(([question, answer]) => (
          <details
            className="group border-t border-border-strong"
            key={question}
          >
            <summary className="flex cursor-pointer items-center justify-between gap-4 py-6 font-semibold hover:underline md:text-lg">
              {question}
              <Plus
                aria-hidden="true"
                className="size-5 shrink-0 text-primary group-open:rotate-45"
              />
            </summary>
            <p className="typography-body max-w-[68ch] pb-6 text-foreground">
              {answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
