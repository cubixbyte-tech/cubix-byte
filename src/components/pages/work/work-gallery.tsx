import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { workProjects } from "@/content/work";

export function WorkGallery() {
  return (
    <section
      aria-labelledby="work-gallery-title"
      className="mt-12 border-t border-border pt-12 md:mt-16 md:pt-16"
    >
      <div className="mb-8 md:mb-10">
        <Eyebrow>Selected projects</Eyebrow>
        <h2 id="work-gallery-title" className="typography-h2 text-foreground">
          Project gallery
        </h2>
      </div>

      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {workProjects.map((project) => {
          const hasImage = project.image.src.trim().length > 0;

          return (
            <li key={project.id} className="min-w-0">
              <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition-colors duration-normal ease-standard hover:border-border-strong">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-muted">
                  {hasImage ? (
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                      <ImageIcon
                        size={24}
                        aria-hidden="true"
                        className="text-muted-foreground"
                      />
                      <span className="typography-label text-muted-foreground">
                        Image placeholder
                      </span>
                      <span className="typography-caption text-muted-foreground">
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <Eyebrow>{project.category}</Eyebrow>
                  <h3 className="typography-h4 text-foreground text-balance">
                    {project.title}
                  </h3>
                  <p className="typography-body mt-3 text-muted-foreground">
                    {project.description}
                  </p>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
