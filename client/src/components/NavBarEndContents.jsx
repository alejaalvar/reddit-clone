/**
 * @file Creates and exports the NavBarEndContents shown in the NavBar, dynamic based on auth status
 * @module client/src/components/NavBarEndContents.jsx
 * @author Alejandro Alvarado <alejalva@pdx.edu>
 */

import { Link } from 'react-router';
import { useAuth } from '../hooks/useAuth.jsx';

/**
 * Closes the daisyUI dropdown by removing focus from whatever is inside it.
 */
function closeDropdown() {
  // the active element might be null, so we use optional chaining to guard it
  document.activeElement?.blur();
}

/**
 * The right side of the NavBar. Guests see Log in and Sign up; a logged-in
 * user sees Create post, u/username and Log out. Renders nothing while
 * the auth status is still loading.
 *
 * Every link and Log out also closes the dropdown, if one is open.
 *
 * @param {object} props
 * @param {boolean} [props.asMenu=false] When true, render each item as an
 *   li for a daisyUI menu: links and buttons drop their btn classes so
 *   they look like menu rows, and the username is a non-clickable
 *   menu-title row. When false, render inline buttons for the navbar.
 */
export default function NavBarEndContents({ asMenu = false }) {
  const { user, status, logout } = useAuth();

  if (status === 'loading') {
    return null;
  }

  if (status === 'guest') {
    if (asMenu) {
      return (
        <>
          <li>
            <Link to="/login" onClick={closeDropdown}>
              Log in
            </Link>
          </li>
          <li>
            <Link to="/register" onClick={closeDropdown}>
              Sign up
            </Link>
          </li>
        </>
      );
    }

    return (
      <>
        <Link to="/login" className="btn btn-ghost btn-sm" onClick={closeDropdown}>
          Log in
        </Link>
        <Link to="/register" className="btn btn-primary btn-sm" onClick={closeDropdown}>
          Sign up
        </Link>
      </>
    );
  }

  const handleLogout = () => {
    closeDropdown();
    logout();
  };

  // Status is authed, show something different
  if (asMenu) {
    return (
      <>
        <li className="menu-title">
          {`u/${user.username}`}
        </li>
        <li>
          <Link to="/submit" onClick={closeDropdown}>
            Create post
          </Link>
        </li>
        <li>
          <button type="button" onClick={handleLogout}>
            Log out
          </button>
        </li>
      </>
    );
  }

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
        onClick={handleLogout}
      >
        Log out
      </button>
    </>
  );
}
