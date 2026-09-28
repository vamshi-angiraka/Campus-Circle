export default function DashboardSkeleton() {
  return (
    <div className="cc-dashboard cc-dashboard-skeleton" aria-busy="true" aria-label="Loading your dashboard">
      <div className="cc-dashboard-main">
        <div className="cc-skel cc-skel-hero" />
        <div className="cc-skel-row">
          {Array.from({ length: 6 }).map((_, i) => (
            <div className="cc-skel cc-skel-chip" key={i} />
          ))}
        </div>
        <div className="cc-skel-row">
          {Array.from({ length: 4 }).map((_, i) => (
            <div className="cc-skel cc-skel-card" key={i} />
          ))}
        </div>
      </div>
      <div className="cc-dashboard-side">
        <div className="cc-skel cc-skel-panel" />
        <div className="cc-skel cc-skel-panel" />
        <div className="cc-skel cc-skel-panel" />
      </div>
    </div>
  );
}
