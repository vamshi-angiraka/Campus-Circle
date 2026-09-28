import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDashboardData } from '../context/DashboardContext';
import { BellIcon, MapPinIcon, MenuIcon, PlusIcon, SearchIcon } from '../components/icons';

function initials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || name[0].toUpperCase();
}

export default function Header({ onToggleSidebar }) {
  const { data } = useDashboardData();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const user = data?.user;
  const unreadNotifications = data?.unread_notifications || 0;

  const handleSearch = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="cc-shell-header">
      <button
        type="button"
        className="cc-shell-menu-toggle"
        aria-label="Open navigation menu"
        onClick={onToggleSidebar}
      >
        <MenuIcon width={22} height={22} />
      </button>

      <form className="cc-shell-search" role="search" onSubmit={handleSearch}>
        <SearchIcon width={18} height={18} aria-hidden="true" />
        <input
          type="search"
          placeholder="Search for books, electronics, furniture, and more"
          aria-label="Search listings"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </form>

      {data?.campus_stats?.has_college && (
        <div className="cc-shell-college-pill">
          <MapPinIcon width={16} height={16} aria-hidden="true" />
          <span>{data.campus_stats.college_name}</span>
        </div>
      )}

      <Link to="/notifications" className="cc-shell-bell" aria-label={`Notifications${unreadNotifications ? `, ${unreadNotifications} unread` : ''}`}>
        <BellIcon width={20} height={20} aria-hidden="true" />
        {unreadNotifications > 0 && (
          <span className="cc-shell-bell-badge">{unreadNotifications > 9 ? '9+' : unreadNotifications}</span>
        )}
      </Link>

      <Link to="/profile" className="cc-shell-header-avatar" aria-label="Your profile">
        {user?.profile_image_url ? <img src={user.profile_image_url} alt="" /> : initials(user?.full_name)}
      </Link>

      <Link to="/sell" className="cc-shell-sell-btn">
        <PlusIcon width={16} height={16} aria-hidden="true" />
        <span>Sell an Item</span>
      </Link>
    </header>
  );
}
