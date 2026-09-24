import { Outlet } from 'react-router-dom';

export default function MainLayout() {
  return (
    <div className="cc-app-shell">
      {/* Primary nav: Home, Search, Sell, Messages, Profile */}
      <main>
        <Outlet />
      </main>
    </div>
  );
}
