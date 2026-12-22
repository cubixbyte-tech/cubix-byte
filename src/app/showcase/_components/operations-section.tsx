import { MiniDashboard } from "@/components/ui";
import { SiteContainer } from "@/components/ui";
import styles from "@/components/ui/mini-dashboard.module.css";

export function OperationsSection() {
  return (
    <section className="section bg-white">
      <SiteContainer>
        <div className="mb-8 flex flex-col items-start justify-between gap-3 sm:mb-[30px] sm:flex-row sm:items-end sm:gap-[30px]">
          <div>
            <p className="eyebrow">01 / OPERATIONS AT A GLANCE</p>
            <h2 className="type-section-title mb-0 text-ink">
              Start with the work that needs you.
            </h2>
          </div>
          <p className="mb-1 max-w-[430px] type-body text-ink-soft">
            Bring incoming requests, team activity and outstanding decisions
            into a shared view that helps people move the day forward.
          </p>
        </div>
        <div className={styles.frame}>
          <MiniDashboard variant="expanded" />
        </div>
      </SiteContainer>
    </section>
  );
}
