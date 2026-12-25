import { ButtonLink, Eyebrow } from "@/components/ui";
import { collaborations } from "@/content/collaborations";

export function SelectedCollaborations() {
  return (
    <section className="py-12 text-center" aria-labelledby="collaborations-title">
      <Eyebrow>Selected collaborations</Eyebrow>
      <h2 id="collaborations-title" className="typography-h3 text-balance">
        Organizations we’ve worked with
      </h2>
      <ul className="my-8 grid gap-x-8 md:grid-cols-2 lg:grid-cols-3">
        {collaborations.map((name) => (
          <li
            key={name}
            className="typography-h4 border-t border-border py-6 text-foreground grayscale"
          >
            {name}
          </li>
        ))}
      </ul>
      <ButtonLink href="/work" variant="outline">
        Explore our work
      </ButtonLink>
    </section>
  );
}
