import { Eyebrow } from "@/components/ui";
import { consultationValueContent } from "@/content/contact";

export function ConsultationValue() {
  return (
    <section
      aria-labelledby="consultation-value-title"
      data-surface="inverse"
      className="relative isolate py-14 text-foreground-inverse before:absolute before:inset-y-0 before:-inset-x-[100vw] before:-z-10 before:bg-surface-inverse sm:py-16 lg:py-20"
    >
      <div className="max-w-[54ch]">
        <Eyebrow light>{consultationValueContent.eyebrow}</Eyebrow>
        <h2
          id="consultation-value-title"
          className="typography-h2 mt-3 text-balance text-foreground-inverse"
        >
          {consultationValueContent.heading}
        </h2>
      </div>

      <ol className="mt-10 grid gap-8 border-t border-mineral/20 pt-10 md:grid-cols-3 md:gap-10">
        {consultationValueContent.items.map((item) => (
          <li key={item.index} className="space-y-2.5">
            <p className="typography-label text-accent">{item.index}</p>
            <h3 className="typography-h4 text-foreground-inverse">
              {item.title}
            </h3>
            <p className="typography-body text-mineral">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
