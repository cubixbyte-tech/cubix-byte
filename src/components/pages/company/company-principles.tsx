import { Eyebrow } from "@/components/ui";
import { companyPrinciplesContent } from "@/content/company";

export function CompanyPrinciples() {
  return (
    <section
      aria-labelledby="company-principles-title"
      className="border-t border-border-strong py-16 sm:py-20 lg:py-24"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Eyebrow>{companyPrinciplesContent.eyebrow}</Eyebrow>
          <h2
            id="company-principles-title"
            className="typography-h2 mt-3 text-balance text-foreground"
          >
            {companyPrinciplesContent.heading}
          </h2>
          <p className="typography-body-large mt-4 max-w-[42ch] text-muted-foreground">
            {companyPrinciplesContent.description}
          </p>
        </div>

        <ol className="divide-y divide-border border-y border-border lg:col-span-7">
          {companyPrinciplesContent.items.map((item) => (
            <li
              key={item.index}
              className="grid gap-2 py-6 sm:grid-cols-[auto_1fr] sm:items-baseline sm:gap-x-8"
            >
              <span className="typography-label text-primary">{item.index}</span>
              <div>
                <h3 className="typography-h4 text-foreground">{item.title}</h3>
                <p className="typography-body mt-1.5 max-w-[54ch] text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
