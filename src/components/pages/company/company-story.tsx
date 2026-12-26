import { Eyebrow } from "@/components/ui";
import { companyStoryContent } from "@/content/company";

export function CompanyStory() {
  return (
    <section
      id="story"
      aria-labelledby="company-story-title"
      className="scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{companyStoryContent.eyebrow}</Eyebrow>
          <h2
            id="company-story-title"
            className="typography-h2 mt-3 text-balance text-foreground"
          >
            {companyStoryContent.heading}
          </h2>
          <div className="mt-6 space-y-4">
            {companyStoryContent.intro.map((paragraph) => (
              <p
                key={paragraph}
                className="typography-body max-w-[52ch] text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 border-t border-border-strong pt-5">
            <p className="typography-label text-primary">FOUNDED</p>
            <p className="typography-display mt-1 text-foreground">
              {companyStoryContent.establishedYear}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-8">
          <ol className="relative space-y-0 border-l border-border-strong pl-8 sm:pl-10">
            {companyStoryContent.chapters.map((chapter) => (
              <li
                key={chapter.index}
                className={`relative pb-10 last:pb-0 ${
                  chapter.highlight
                    ? "my-2 rounded-lg border border-border bg-surface-inverse px-6 py-6 text-foreground-inverse sm:px-8"
                    : "border-b border-border pt-1 first:pt-0 last:border-b-0"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-2 -left-[calc(2rem+5px)] grid size-2.5 rounded-full sm:-left-[calc(2.5rem+5px)] ${
                    chapter.highlight
                      ? "top-7 bg-accent ring-4 ring-surface-inverse"
                      : "bg-primary ring-4 ring-background"
                  }`}
                />
                <p
                  className={`typography-label ${
                    chapter.highlight ? "text-accent" : "text-primary"
                  }`}
                >
                  {chapter.index}
                </p>
                <h3
                  className={`typography-h4 mt-2 ${
                    chapter.highlight
                      ? "text-foreground-inverse"
                      : "text-foreground"
                  }`}
                >
                  {chapter.title}
                </h3>
                <p
                  className={`typography-body mt-2 max-w-[54ch] ${
                    chapter.highlight
                      ? "text-mineral"
                      : "text-muted-foreground"
                  }`}
                >
                  {chapter.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
