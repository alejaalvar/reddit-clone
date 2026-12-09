/**
 * @file Creates and exports the NavBar shown at the top of every page
 * @module client/src/components/NavBar.jsx
 * @author Alejandro Alvarado <alejalva@pdx.edu>
 */

import { Link } from 'react-router';
import NavBarEndContents from './NavBarEndContents.jsx';

/**
 * Logo on the left, linking home. On the right: Log in and Sign up for
 * guests, or u/username and Log out for a logged-in user.
 *
 * While a saved token is still being checked the right side stays
 * empty, so a logged-in user never sees "Log in" flash on reload.
 */
export default function NavBar() {
  return (
    <nav className="navbar bg-base-100 shadow-sm px-4">
      <div className="navbar-start">
        <Link to="/" className="text-xl font-bold">
          Reddit Clone
        </Link>
      </div>
      <div className="navbar-end gap-2">
        <div className="hidden md:flex items-center gap-2">
          <NavBarEndContents />
        </div>
        <div className="dropdown dropdown-end md:hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost">
            ☰
          </div>
          <ul className="dropdown-content menu">
            <NavBarEndContents />
          </ul>
        </div>
      </div>
    </nav>
  );
}
