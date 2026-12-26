import { Eyebrow } from "@/components/ui";
import { companyMissionVisionContent } from "@/content/company";

export function CompanyMissionVision() {
  const { mission, vision } = companyMissionVisionContent;

  return (
    <section
      aria-label="Mission and vision"
      className="py-6 sm:py-8 lg:py-10"
    >
      <div className="grid overflow-hidden rounded-xl border border-border md:grid-cols-2">
        <div
          data-surface="inverse"
          className="flex flex-col justify-between bg-surface-inverse p-8 text-foreground-inverse sm:p-10 lg:p-14"
        >
          <div>
            <Eyebrow light>{mission.eyebrow}</Eyebrow>
            <h2 className="typography-h2 mt-5 text-balance text-foreground-inverse">
              {mission.heading}
            </h2>
          </div>
          <p className="typography-body-large mt-8 max-w-[44ch] border-t border-mineral/20 pt-6 text-mineral">
            {mission.description}
          </p>
        </div>

        <div className="flex flex-col justify-between bg-surface-muted p-8 text-foreground sm:p-10 lg:p-14">
          <div>
            <Eyebrow>{vision.eyebrow}</Eyebrow>
            <h2 className="typography-h2 mt-5 text-balance text-foreground">
              {vision.heading}
            </h2>
          </div>
          <p className="typography-body-large mt-8 max-w-[44ch] border-t border-border-strong pt-6 text-foreground">
            {vision.description}
          </p>
        </div>
      </div>
    </section>
  );
}
