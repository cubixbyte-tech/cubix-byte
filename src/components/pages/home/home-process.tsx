import { Eyebrow } from "@/components/ui";
import { stages } from "@/content/homepage";
import { TextLink } from "./text-link";
import { section, heading } from "./styles";

export function HomeProcess() {
  return (
    <section className={section}>
      <Eyebrow>How we work</Eyebrow>
      <h2 className={heading}>Clarity before velocity</h2>
      <ol className="mb-8 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        {stages.map(([name, copy], index) => (
          <li key={name} className="max-md:grid max-md:grid-cols-[auto_1fr] max-md:gap-x-4">
            <span className="typography-label row-span-2 flex items-center gap-4 text-primary max-md:flex-col after:grow after:bg-border-strong max-md:after:w-px md:after:h-px">
              <span className="grid size-10 place-items-center rounded-full bg-surface-inverse text-foreground-inverse md:size-12">
                0{index + 1}
              </span>
            </span>
            <h3 className="typography-h5 mt-1 mb-2 text-balance md:mt-5 xl:min-h-[2.6em]">{name}</h3>
            <p className="typography-body text-foreground">{copy}</p>
          </li>
        ))}
      </ol>
      <TextLink href="/company#process">Our delivery process</TextLink>
    </section>
  );
}
