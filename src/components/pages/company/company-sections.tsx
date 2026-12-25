import { companySections } from "@/config/navigation";

export function CompanySections() {
  return companySections.map(({ id, label }) => (
    <section key={id} id={id} className="scroll-mt-24 border-t border-border py-12">
      <h2 className="typography-h2">{label}</h2>
    </section>
  ));
}
