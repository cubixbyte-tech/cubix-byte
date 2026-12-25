import { Eyebrow } from "@/components/ui";
import { stages } from "@/content/homepage";
import { TextLink } from "./text-link";
import { section, heading } from "./styles";

export function HomeProcess() {
  return (
    <section className={section}>
      <Eyebrow>How we work</Eyebrow>
      <h2 className={heading}>Clarity before velocity</h2>
      <ol className="mb-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stages.map(([name, copy], index) => (
          <li key={name}>
            <span className="typography-label flex items-center gap-4 text-primary after:h-px after:grow after:bg-border-strong">
              <span className="grid size-12 place-items-center rounded-full bg-surface-muted text-foreground">
                0{index + 1}
              </span>
            </span>
            <h3 className="typography-h5 my-3">{name}</h3>
            <p className="typography-body text-muted-foreground">{copy}</p>
          </li>
        ))}
      </ol>
      <TextLink href="/process">Our delivery process</TextLink>
    </section>
  );
}
