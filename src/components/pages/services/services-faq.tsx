import { Eyebrow } from "@/components/ui";
import { FaqSection } from "@/components/shared/faq-section";
import { questions } from "@/content/services/overview";

export function ServicesFaq() {
  return (
    <FaqSection
      id="faq"
      className="scroll-mt-24 gap-6 pt-16 lg:grid-cols-[2fr_3fr]"
      items={questions.map(([question, answer]) => ({ question, answer }))}
      heading={<><Eyebrow>FAQ</Eyebrow><h2 className="typography-h3 mb-8 text-balance">Choosing a service partner</h2></>}
    />
  );
}
