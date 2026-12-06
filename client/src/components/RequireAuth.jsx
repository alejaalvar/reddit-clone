/**
 * @file Creates and exports RequireAuth, a layout route for logged-in-only pages
 * @module client/src/components/RequireAuth.jsx
 * @author Max Fylan
 */

import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../hooks/useAuth.jsx';

/**
 * GuestOnly's opposite: a guest is sent to /login, and GuestOnly sends
 * them back to state.from (the page they asked for) once they log in.
 *
 * While a saved token is still being checked nothing renders, so a
 * logged-in person isn't bounced to /login on a reload.
 */
export default function RequireAuth() {
  const { status } = useAuth();
  const location = useLocation();

  if (status === 'loading') return null;
  if (status === 'guest') return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
}
