import { Eyebrow } from "@/components/ui";
import { FaqSection } from "@/components/shared/faq-section";

export function ServiceDetailFaq({ items, heading }: {
  heading?: [string, string];
  items: [string, string][];
}) {
  return (
    <FaqSection
      items={items.map(([question, answer]) => ({ question, answer }))}
      openFirst={!!heading}
      heading={heading ? <><Eyebrow>FAQ</Eyebrow><h2 className="typography-h2">{heading[0]} <span className="text-primary">{heading[1]}</span></h2></> : <h2 className="typography-h3">Before you begin</h2>}
    />
  );
}
