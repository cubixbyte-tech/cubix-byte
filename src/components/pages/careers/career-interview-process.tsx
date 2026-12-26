import { careerInterviewRounds } from "@/content/careers";

export function CareerInterviewProcess({ compact = false }: { compact?: boolean }) {
  return (
    <section aria-labelledby="career-interviews-title" className={compact ? "rounded-xl bg-surface-muted p-6 sm:p-10" : "grid gap-8 lg:grid-cols-[0.8fr_1.8fr] lg:gap-12"}>
      <div>
        <h2 id="career-interviews-title" className={compact ? "typography-h3" : "typography-h2 max-w-[18ch] text-balance"}>
          {compact ? "Three interview rounds" : "From introduction to a decision."}
        </h2>
        <p className="typography-body-small mt-3 text-muted-foreground">HR reviews emailed applications before the interview stages.</p>
      </div>
      <ol className={`grid gap-6 sm:grid-cols-3 ${compact ? "mt-7" : ""}`}>
        {careerInterviewRounds.map((round, index) => (
          <li key={round.title} className="relative">
            <div className="mb-4 flex items-center gap-3">
              <span aria-label={`Round ${index + 1}`} className="grid size-9 shrink-0 place-items-center rounded-full bg-surface-muted font-mono font-semibold text-primary border border-border-strong">{index + 1}</span>
              {index < careerInterviewRounds.length - 1 && <span className="hidden grow border-t border-border-strong sm:block" aria-hidden="true" />}
            </div>
            <h3 className="typography-h4">{round.title}</h3>
            <p className="typography-body-small mt-2 text-muted-foreground">{round.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
