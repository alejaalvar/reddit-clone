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
 *
 * On md screens and up the links sit inline. On small screens they move
 * into a hamburger dropdown that uses daisyUI's menu component, with
 * NavBarEndContents rendered in its asMenu mode.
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
        {/*
            By default, we want to hide this on small screens because
            it squishes the content together.

            Both copies of the links are always in the DOM; CSS hides one.
            The aria-labels name each copy for screen readers and let tests
            pick one copy with within().
        */}
        <div role="group" aria-label="Account" className="hidden md:flex items-center gap-2">
          <NavBarEndContents />
        </div>
        {/* By default, put the contents inside of a hamburger menu for small screens */}
        <div className="dropdown dropdown-end md:hidden">
          {/*
                        According to the DaisyUI documentation, we need
                        to use a div because of a CSS bug
                        in Safari that prevents button elements from
                        being focused, so we use tabindex as a
                        workaround. We also use a role and aria-label
                        to make this approach accessible.
          */}
          <div tabIndex={0} role="button" aria-label="Open menu" className="btn btn-ghost">
            ☰
          </div>
          {/*
              tabIndex={-1} lets the menu take focus (so clicking inside
              it doesn't close the dropdown) without adding a tab stop
          */}
          <ul
            tabIndex={-1}
            aria-label="Account menu"
            className="dropdown-content menu bg-base-100 rounded-box z-10 w-52 p-2 shadow-sm"
          >
            <NavBarEndContents asMenu />
          </ul>
        </div>
      </div>
    </nav>
  );
}
