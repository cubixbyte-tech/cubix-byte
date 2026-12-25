import { principles } from "@/content/homepage";

export function HomeOperatingIdea() {
  return (
    <section className="rounded-lg bg-surface-inverse px-6 py-12 text-foreground-inverse md:p-16">
      <h2 className="typography-h2">We make complexity usable</h2>
      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        {principles.map(([name, copy], index) => (
          <div key={name} className="border-t border-jade pt-5">
            <span className="typography-label text-jade">0{index + 1}</span>
            <h3 className="typography-h5 my-3">{name}</h3>
            <p className="typography-body text-mineral">{copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
