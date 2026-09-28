import { Outlet } from 'react-router-dom';

// Pass-through: each page under this layout manages its own full-page chrome
// (the landing page's header/sections/footer, or the auth split-panel shell
// from components/auth/AuthShell). A previous version wrapped every route in
// a `.cc-auth-shell` div, which collided with the AuthShell component's own
// class of the same name and broke the landing page's layout.
export default function AuthLayout() {
  return <Outlet />;
}
