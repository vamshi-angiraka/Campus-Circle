import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="cc-auth-shell">
      <Outlet />
    </div>
  );
}
