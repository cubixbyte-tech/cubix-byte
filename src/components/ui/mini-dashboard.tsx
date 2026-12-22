import styles from "./mini-dashboard.module.css";

export function MiniDashboard({
  variant = "default",
}: {
  variant?: "default" | "expanded";
}) {
  return (
    <div
      className={`${styles.dashboard} ${variant === "expanded" ? styles.expanded : ""}`}
      aria-label="Illustration of the NexusOps operations dashboard"
    >
      <div className={styles.sidebar}>
        <div className={styles.logo}>
          <span className={styles.logoMark} /> NexusOps
        </div>
        <div className={`${styles.sideItem} ${styles.sideItemActive}`}>
          <span /> Overview
        </div>
        <div className={styles.sideItem}>
          <span /> Work queue
        </div>
        <div className={styles.sideItem}>
          <span /> Customers
        </div>
        <div className={styles.sideItem}>
          <span /> Reports
        </div>
        <div className={styles.avatar}>AM</div>
      </div>
      <div className={styles.content}>
        <div className={styles.topbar}>
          <span>Tuesday, 10:42 AM</span>
          <span className={styles.user}>
            Operations team <i />
          </span>
        </div>
        <div className={styles.titleRow}>
          <div>
            <span className={styles.overline}>WORKSPACE / OVERVIEW</span>
            <h3>Good morning, Amina</h3>
          </div>
          <span className={styles.period}>This month⌄</span>
        </div>
        <div className={styles.metricGrid}>
          <div className={styles.metricCard}>
            <span>Open requests</span>
            <strong>128</strong>
            <small className={styles.positive}>↓ 12% this week</small>
          </div>
          <div className={styles.metricCard}>
            <span>Avg. response time</span>
            <strong>1.8h</strong>
            <small className={styles.positive}>↓ 34 min</small>
          </div>
          <div className={styles.metricCard}>
            <span>Tasks completed</span>
            <strong>94%</strong>
            <small>On track this month</small>
          </div>
        </div>
        <div className={styles.lower}>
          <div className={styles.chart}>
            <div className={styles.chartTitle}>
              <strong>Request activity</strong>
              <span>Last 7 days</span>
            </div>
            <div className={styles.chartBars}>
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className={styles.chartLabels}>
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
          <div className={styles.queue}>
            <strong>Needs attention</strong>
            <div>
              <i className={styles.queueOrange} />
              <span>New requests</span>
              <b>08</b>
            </div>
            <div>
              <i className={styles.queueBlue} />
              <span>Waiting for review</span>
              <b>12</b>
            </div>
            <div>
              <i className={styles.queueGreen} />
              <span>Ready to close</span>
              <b>06</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
