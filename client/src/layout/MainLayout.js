import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DashboardProvider } from '../context/DashboardContext';
import Sidebar from './Sidebar';
import Header from './Header';
import './appShell.css';

// Authenticated pages (Dashboard, Marketplace, My Listings, ...) get the full
// app shell — sidebar + header — built here once and reused by every route
// nested under MainLayout. Public visitors (guests browsing /marketplace,
// /listings/:id, /users/:id) fall through to a bare <Outlet />, exactly as
// before, so nothing about the existing public browsing experience changes.
export default function MainLayout() {
  const { isAuthenticated } = useAuth();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="cc-app-shell">
        <Outlet />
      </div>
    );
  }

  return (
    <DashboardProvider>
      <div className="cc-shell">
        <Sidebar mobileOpen={mobileNavOpen} onNavigate={() => setMobileNavOpen(false)} />
        {mobileNavOpen && (
          <button
            type="button"
            className="cc-shell-scrim"
            aria-label="Close navigation menu"
            onClick={() => setMobileNavOpen(false)}
          />
        )}
        <div className="cc-shell-main">
          <Header onToggleSidebar={() => setMobileNavOpen((open) => !open)} />
          <main className="cc-shell-content">
            <Outlet />
          </main>
        </div>
      </div>
    </DashboardProvider>
  );
}
