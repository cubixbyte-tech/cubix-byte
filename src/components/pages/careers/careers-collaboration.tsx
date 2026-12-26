import { Search, MessagesSquare, Layers, PenTool } from "lucide-react";
import { careerDisciplines } from "@/content/careers";

const icons = [Search, MessagesSquare, Layers, PenTool];

export function CareersCollaboration() {
  return (
    <section aria-labelledby="career-disciplines-title" className="relative isolate grid items-center gap-10 rounded-xl bg-surface-muted p-6 sm:p-10 lg:grid-cols-[0.8fr_1.8fr] lg:p-12 [anchor-name:--ribbon-middle]">
      <h2 id="career-disciplines-title" className="typography-h2 max-w-[16ch] text-balance">Different disciplines. <span className="text-primary">One direction.</span></h2>
      <ol className="relative grid grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4 lg:before:absolute lg:before:top-8 lg:before:right-[12%] lg:before:left-[12%] lg:before:border-t lg:before:border-primary/40 lg:before:content-['']">
        {careerDisciplines.map((item, index) => {
          const Icon = icons[index];
          return (
            <li className="relative grid grid-cols-[auto_1fr] gap-4 sm:flex sm:flex-col sm:items-start lg:items-center lg:text-center" key={item.title}>
              <div className={`grid size-16 shrink-0 place-items-center rounded-full border border-border-strong shadow-sm ${index === 2 ? "bg-deep-forest text-foreground-inverse" : "bg-background text-primary"}`}>
                <Icon size={25} strokeWidth={1.7} aria-hidden="true" />
              </div>
              <div>
                <h3 className="typography-h4">{item.title}</h3>
                <p className="typography-body-small mt-2 text-muted-foreground">{item.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
