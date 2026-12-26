import { careerValues } from "@/content/careers";

export function CareersValues() {
  return (
    <section aria-labelledby="career-values-title" className="grid gap-8 border-y border-border py-10 lg:grid-cols-[0.8fr_1.8fr] lg:gap-12">
      <h2 id="career-values-title" className="typography-h2 max-w-[16ch] text-balance">Good work is a team habit.</h2>
      <div className="grid gap-6 sm:grid-cols-3">
        {careerValues.map((value) => (
          <div key={value.title} className="border-l border-border-strong pl-4">
            <h3 className="typography-h4">{value.title}</h3>
            <p className="typography-body mt-2 text-muted-foreground">{value.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
