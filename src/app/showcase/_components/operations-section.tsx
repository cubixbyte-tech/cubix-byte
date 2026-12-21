import { MiniDashboard } from "@/components/ui";

export function OperationsSection() {
  return (
    <section className="section showcase-dashboard-section">
      <div className="container">
        <div className="showcase-caption">
          <div>
            <p className="eyebrow">01 / OPERATIONS AT A GLANCE</p>
            <h2>Start with the work that needs you.</h2>
          </div>
          <p>
            Bring incoming requests, team activity and outstanding decisions
            into a shared view that helps people move the day forward.
          </p>
        </div>
        <div className="dashboard-wrap showcase-dashboard">
          <MiniDashboard />
        </div>
      </div>
    </section>
  );
}
