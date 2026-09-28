import { useNavigate } from 'react-router-dom';
import { MapPinIcon, ShieldCheckIcon } from '../icons';

export default function CampusStats({ stats }) {
  const navigate = useNavigate();

  if (!stats.has_college) {
    return (
      <section className="cc-panel cc-campus-stats cc-campus-stats-empty">
        <MapPinIcon width={20} height={20} />
        <p>Complete your profile to join your campus community.</p>
        <button type="button" className="cc-dash-btn-secondary cc-dash-btn-sm" onClick={() => navigate('/profile')}>
          Complete Profile
        </button>
      </section>
    );
  }

  return (
    <section className="cc-panel cc-campus-stats">
      <div className="cc-campus-stats-header">
        <MapPinIcon width={18} height={18} />
        <div>
          <strong>{stats.college_name}</strong>
          {stats.is_verified_community && (
            <span className="cc-campus-verified">
              <ShieldCheckIcon width={13} height={13} /> Verified Campus Community
            </span>
          )}
        </div>
      </div>
      <div className="cc-campus-stats-grid">
        <div>
          <strong>{stats.active_listings}</strong>
          <span>Listings</span>
        </div>
        <div>
          <strong>{stats.students}</strong>
          <span>Students</span>
        </div>
        <div>
          <strong>{stats.active_categories}</strong>
          <span>Categories</span>
        </div>
      </div>
      <button type="button" className="cc-panel-link" onClick={() => navigate('/marketplace')}>
        Explore Community →
      </button>
    </section>
  );
}
