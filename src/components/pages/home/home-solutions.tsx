import { Eyebrow } from "@/components/ui";
import { solutions } from "@/config/navigation";
import { pathways } from "@/content/homepage";
import { TextLink } from "./text-link";
import { section, heading, split } from "./styles";

export function HomeSolutions() {
  return (
    <section className={`${section} ${split} [anchor-name:--ribbon-middle]`}>
      <div className="lg:sticky lg:top-28 lg:self-start">
        <Eyebrow>What we can build</Eyebrow>
        <h2 className={heading}>From capability to system</h2>
        <TextLink href="/solutions">All solutions</TextLink>
      </div>
      <ul className="divide-y divide-border">
        {solutions
          .filter(({ href }) => pathways[href])
          .map(({ label, href }) => (
            <li key={href} className="py-5 first:pt-0 last:pb-0 md:py-6">
              <h3 className="typography-h5">
                <TextLink href={href}>{label}</TextLink>
              </h3>
              <p className="typography-body mt-2 max-w-[60ch] text-pretty text-foreground">
                {pathways[href]}
              </p>
            </li>
          ))}
      </ul>
    </section>
  );
}
