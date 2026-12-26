import { Eyebrow } from "@/components/ui";
import { contactHeroContent } from "@/content/contact";
import { ConsultationForm } from "./consultation-form";

export function ContactHero() {
  return (
    <section
      aria-labelledby="contact-hero-title"
      className="pb-14 sm:pb-16 lg:pb-20"
    >
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6 lg:pt-4">
          <Eyebrow>{contactHeroContent.eyebrow}</Eyebrow>
          <h1
            id="contact-hero-title"
            className="typography-h1 mt-4 max-w-[16ch] text-balance text-foreground"
          >
            {contactHeroContent.title}
          </h1>
          <p className="typography-body-large mt-5 max-w-[50ch] text-muted-foreground">
            {contactHeroContent.description}
          </p>

          <div className="mt-8 border-t border-border-strong pt-6">
            <p className="typography-label text-primary">
              {contactHeroContent.positioning}
            </p>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {contactHeroContent.highlights.map((item) => (
                <li
                  key={item}
                  className="typography-body-small flex items-start gap-2.5 text-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-6">
          <ConsultationForm />
        </div>
      </div>
    </section>
  );
}
