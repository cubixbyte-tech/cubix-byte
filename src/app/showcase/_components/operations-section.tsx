import { MiniDashboard } from "@/components/ui";

export function OperationsSection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="container">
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
        <div className="dashboard-wrap rounded-2xl [&_.dashboard]:min-h-[465px] [&_.dashboard]:grid-cols-[176px_minmax(0,1fr)] [&_.dashboard]:text-[10px] [&_.dashboard-sidebar]:gap-[11px] [&_.dashboard-sidebar]:px-4 [&_.dashboard-sidebar]:py-[23px] [&_.dashboard-content]:px-[30px] [&_.dashboard-content]:py-6 [&_.dashboard-logo]:text-xs [&_.dashboard-side-item]:px-2 [&_.dashboard-side-item]:py-[9px] [&_.dashboard-side-item]:text-[9px] [&_.dashboard-topbar]:text-[8px] [&_.dashboard-title-row_h3]:text-lg [&_.dashboard-overline]:text-[7px] [&_.dashboard-period]:text-[8px] [&_.metric-card]:gap-1.5 [&_.metric-card]:p-[13px] [&_.metric-card>span]:text-[8px] [&_.metric-card_strong]:text-[23px] [&_.metric-card_small]:text-[7px] [&_.dashboard-lower]:mt-[14px] [&_.dashboard-lower]:gap-[13px] [&_.chart-card]:min-h-[155px] [&_.chart-card]:p-[13px] [&_.queue-card]:min-h-[155px] [&_.queue-card]:p-[13px] [&_.chart-title]:text-[7px] [&_.chart-title_strong]:text-[10px] [&_.queue-card>strong]:text-[10px] [&_.chart-bars]:h-[94px] [&_.chart-bars_i]:w-[13px] [&_.chart-labels]:text-[7px] [&_.queue-card>div]:px-0 [&_.queue-card>div]:py-[9px] [&_.queue-card>div]:text-[8px] [&_.queue-card>div_b]:text-[9px] max-[760px]:[&_.dashboard]:min-h-[355px] max-[760px]:[&_.dashboard]:grid-cols-[114px_minmax(0,1fr)] max-[760px]:[&_.dashboard-content]:px-[11px] max-[760px]:[&_.dashboard-content]:py-[14px] max-[760px]:[&_.dashboard-sidebar]:px-2 max-[760px]:[&_.dashboard-sidebar]:py-[14px] max-[760px]:[&_.metric-card]:p-[7px] max-[760px]:[&_.metric-card_strong]:text-base max-[760px]:[&_.dashboard-lower]:grid-cols-1 max-[760px]:[&_.queue-card]:hidden max-[390px]:[&_.dashboard]:grid-cols-[88px_minmax(0,1fr)] max-[390px]:[&_.dashboard-sidebar]:px-[5px] max-[390px]:[&_.dashboard-title-row_h3]:text-xs">
          <MiniDashboard />
        </div>
      </div>
    </section>
  );
}
