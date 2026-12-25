import { Eyebrow } from "@/components/ui";
import { collaborations } from "@/content/homepage";
import { section, split } from "./styles";

export function HomeCollaborations() {
  return (
    <section className={section} aria-labelledby="collaborations-title">
      <Eyebrow>SELECTED COLLABORATIONS</Eyebrow>
      <div className={`mt-3 items-center ${split}`}>
        <h2 id="collaborations-title" className="typography-h2 text-balance">
          Organizations we’ve worked with
        </h2>
        <p className="typography-body-large max-w-[48ch] text-pretty text-foreground">
          We’ve worked alongside teams building better ways to operate, serve
          their customers, and move their ideas forward.
        </p>
      </div>
      <ul className="mt-8 grid grid-cols-1 gap-x-8 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
        {collaborations.map((name) => (
          <li key={name} className="grid place-items-center border-t border-border py-5 md:py-8">
            <span className="typography-h5 text-center text-balance text-foreground grayscale">
              {name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
