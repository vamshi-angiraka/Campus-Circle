export default function DashboardEmptyState({ icon, title, action }) {
  return (
    <div className="cc-empty-state">
      {icon && <span className="cc-empty-state-icon">{icon}</span>}
      <p>{title}</p>
      {action}
    </div>
  );
}
