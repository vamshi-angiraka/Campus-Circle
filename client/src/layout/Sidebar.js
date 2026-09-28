import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDashboardData } from '../context/DashboardContext';
import {
  GridIcon,
  ShoppingBagIcon,
  LayersIcon,
  HeartIcon,
  MessageIcon,
  BellIcon,
  IdCardIcon,
  ShieldCheckIcon,
  InfoIcon,
  SettingsIcon,
  LogOutIcon,
} from '../components/icons';

const MAIN_NAV = [
  { to: '/dashboard', label: 'Dashboard', Icon: GridIcon },
  { to: '/marketplace', label: 'Marketplace', Icon: ShoppingBagIcon },
  { to: '/my-listings', label: 'My Listings', Icon: LayersIcon },
  { to: '/favorites', label: 'Saved Items', Icon: HeartIcon },
  { to: '/messages', label: 'Messages', Icon: MessageIcon, badgeKey: 'unread_messages' },
  { to: '/notifications', label: 'Notifications', Icon: BellIcon, badgeKey: 'unread_notifications' },
  { to: '/profile', label: 'Profile', Icon: IdCardIcon },
];

const QUICK_ACCESS = [
  { to: '/safety', label: 'Safety Center', Icon: ShieldCheckIcon },
  { to: '/help', label: 'Help & Support', Icon: InfoIcon },
  { to: '/settings', label: 'Settings', Icon: SettingsIcon },
];

const SUPPORT_GROUP = [
  { to: '/safety', label: 'Safety Center', Icon: ShieldCheckIcon },
  { to: '/help', label: 'Help & Support', Icon: InfoIcon },
  { to: '/report-an-issue', label: 'Report an Issue', Icon: ShieldCheckIcon },
];

function initials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || name[0].toUpperCase();
}

export default function Sidebar({ mobileOpen, onNavigate }) {
  const { logout } = useAuth();
  const { data } = useDashboardData();
  const navigate = useNavigate();
  const user = data?.user;

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleProfileClick = () => {
    navigate('/profile');
    onNavigate?.();
  };

  return (
    <aside className={`cc-shell-sidebar${mobileOpen ? ' cc-shell-sidebar-open' : ''}`}>
      <div className="cc-shell-brand">
        <span className="cc-shell-brand-mark" aria-hidden="true">
          <ShoppingBagIcon width={20} height={20} />
        </span>
        <span className="cc-shell-brand-name">CampusCircle</span>
      </div>

      <nav className="cc-shell-nav" aria-label="Primary">
        {MAIN_NAV.map(({ to, label, Icon, badgeKey }) => {
          const badge = badgeKey ? data?.[badgeKey] : 0;
          return (
            <NavLink
              key={to}
              to={to}
              onClick={onNavigate}
              className={({ isActive }) => `cc-shell-nav-link${isActive ? ' cc-shell-nav-link-active' : ''}`}
            >
              <Icon width={19} height={19} aria-hidden="true" />
              <span>{label}</span>
              {Boolean(badge) && <span className="cc-shell-nav-badge">{badge > 99 ? '99+' : badge}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="cc-shell-quick-access">
        <p className="cc-shell-section-label">Safety & Support</p>
        {SUPPORT_GROUP.map(({ to, label, Icon }) => (
          <NavLink key={label} to={to} onClick={onNavigate} className="cc-shell-nav-link cc-shell-nav-link-quiet">
            <Icon width={18} height={18} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}

        <p className="cc-shell-section-label cc-shell-section-label-secondary">Account</p>
        {QUICK_ACCESS.filter(({ to }) => to === '/settings').map(({ to, label, Icon }) => (
          <NavLink key={label} to={to} onClick={onNavigate} className="cc-shell-nav-link cc-shell-nav-link-quiet">
            <Icon width={18} height={18} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>

      <div className="cc-shell-safety-card">
        <ShieldCheckIcon width={20} height={20} aria-hidden="true" />
        <div>
          <strong>Stay Safe on Campus</strong>
          <p>Meet in public campus spots and verify buyers before you hand over an item.</p>
        </div>
      </div>

      <div className="cc-shell-profile-wrap">
        <button type="button" className="cc-shell-profile" onClick={handleProfileClick} title="Open your profile">
          <span className="cc-shell-avatar" aria-hidden="true">
            {user?.profile_image_url ? (
              <img src={user.profile_image_url} alt="" />
            ) : (
              initials(user?.full_name)
            )}
          </span>
          <span className="cc-shell-profile-info">
            <strong>{user?.full_name || 'Your account'}</strong>
            <span>
              {[user?.department_name, user?.year_of_study ? `Year ${user.year_of_study}` : null]
                .filter(Boolean)
                .join(' • ') || 'Complete your profile'}
            </span>
            <span className="cc-shell-profile-college">{user?.college_name || 'No college linked'}</span>
          </span>
        </button>
        <button type="button" className="cc-shell-logout-btn" onClick={handleLogout} aria-label="Log out">
          <LogOutIcon width={16} height={16} aria-hidden="true" />
          <span>Log out</span>
        </button>
      </div>
    </aside>
  );
}
