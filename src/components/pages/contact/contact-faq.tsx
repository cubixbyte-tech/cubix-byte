import { Plus } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { contactFaqContent } from "@/content/contact";

export function ContactFaq() {
  return (
    <section
      aria-labelledby="contact-faq-title"
      className="grid gap-8 pt-14 sm:pt-16 lg:grid-cols-[2fr_3fr] lg:gap-12"
    >
      <div>
        <Eyebrow>{contactFaqContent.eyebrow}</Eyebrow>
        <h2
          id="contact-faq-title"
          className="typography-h3 mt-2 text-balance text-foreground"
        >
          {contactFaqContent.heading}
        </h2>
      </div>

      <div className="border-b border-border">
        {contactFaqContent.items.map((item) => (
          <details
            key={item.question}
            className="group border-t border-border-strong"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xs py-5 font-semibold text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring md:text-lg [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <Plus
                aria-hidden="true"
                className="size-5 shrink-0 text-primary transition-transform duration-200 motion-reduce:transition-none group-open:rotate-45"
              />
            </summary>
            <p className="typography-body max-w-[65ch] pb-5 text-muted-foreground">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
