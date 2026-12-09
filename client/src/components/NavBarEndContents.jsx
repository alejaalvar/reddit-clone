/**
 * @file Creates and exports the NavBarEndContents shown in the NavBar, dynamic based on auth status
 * @module client/src/components/NavBarEndContents.jsx
 * @author Alejandro Alvarado <alejalva@pdx.edu>
 */

import { Link } from 'react-router';
import { useAuth } from '../hooks/useAuth.jsx';

function closeDropdown() {
  // the active element might be null, so we use optional chaining to guard it
  document.activeElement?.blur();
}

export default function NavBarEndContents() {
  const { user, status, logout } = useAuth();

  if (status === 'loading') {
    return null;
  }

  if (status === 'guest') {
    return (
      <>
        <Link to="/login" className="btn btn-ghost btn-sm" onClick={closeDropdown}>
          Log in
        </Link>
        <Link to="/register" className="btn btn-primary btn-sm" onClick={closeDropdown}>
          Signup
        </Link>
      </>
    );
  }

  // Status is authed, show something different
  return (
    <>
      <Link to="/submit" className="btn btn-primary btn-sm" onClick={closeDropdown}>
        Create post
      </Link>
      <span className="font-medium">
        {`u/${user.username}`}
      </span>
      <button
        type="button"
        className="btn btn-ghost btn-sm"
        onClick={() => {
          closeDropdown();
          logout();
        }}
      >
        Log out
      </button>
    </>
  );
}
