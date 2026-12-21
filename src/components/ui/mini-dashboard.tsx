export function MiniDashboard() {
  return (
    <div
      className="dashboard"
      aria-label="Illustration of the NexusOps operations dashboard"
    >
      <div className="dashboard-sidebar">
        <div className="dashboard-logo">
          <span /> NexusOps
        </div>
        <div className="dashboard-side-item active">
          <span /> Overview
        </div>
        <div className="dashboard-side-item">
          <span /> Work queue
        </div>
        <div className="dashboard-side-item">
          <span /> Customers
        </div>
        <div className="dashboard-side-item">
          <span /> Reports
        </div>
        <div className="dashboard-side-avatar">AM</div>
      </div>
      <div className="dashboard-content">
        <div className="dashboard-topbar">
          <span>Tuesday, 10:42 AM</span>
          <span className="dashboard-user">
            Operations team <i />
          </span>
        </div>
        <div className="dashboard-title-row">
          <div>
            <span className="dashboard-overline">WORKSPACE / OVERVIEW</span>
            <h3>Good morning, Amina</h3>
          </div>
          <span className="dashboard-period">This month⌄</span>
        </div>
        <div className="metric-grid">
          <div className="metric-card">
            <span>Open requests</span>
            <strong>128</strong>
            <small className="positive">↓ 12% this week</small>
          </div>
          <div className="metric-card">
            <span>Avg. response time</span>
            <strong>1.8h</strong>
            <small className="positive">↓ 34 min</small>
          </div>
          <div className="metric-card">
            <span>Tasks completed</span>
            <strong>94%</strong>
            <small>On track this month</small>
          </div>
        </div>
        <div className="dashboard-lower">
          <div className="chart-card">
            <div className="chart-title">
              <strong>Request activity</strong>
              <span>Last 7 days</span>
            </div>
            <div className="chart-bars">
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
            <div className="chart-labels">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
          <div className="queue-card">
            <strong>Needs attention</strong>
            <div>
              <i className="queue-orange" />
              <span>New requests</span>
              <b>08</b>
            </div>
            <div>
              <i className="queue-blue" />
              <span>Waiting for review</span>
              <b>12</b>
            </div>
            <div>
              <i className="queue-green" />
              <span>Ready to close</span>
              <b>06</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
