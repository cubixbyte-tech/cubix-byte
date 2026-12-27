import { Eyebrow } from "@/components/ui";
import { FaqSection } from "@/components/shared/faq-section";
import { contactFaqContent } from "@/content/contact";

export function ContactFaq() {
  return (
    <FaqSection
      labelledBy="contact-faq-title"
      className="gap-8 pt-14 sm:pt-16 lg:grid-cols-[2fr_3fr] lg:gap-12"
      items={contactFaqContent.items}
      heading={<><Eyebrow>{contactFaqContent.eyebrow}</Eyebrow><h2 id="contact-faq-title" className="typography-h3 mt-2 text-balance text-foreground">{contactFaqContent.heading}</h2></>}
    />
  );
}
