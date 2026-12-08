/**
 * @file Creates and exports AppLayout, the frame every page renders inside
 * @module client/src/components/AppLayout.jsx
 * @author Alejandro Alvarado <alejalva@pdx.edu>
 */

import { Outlet } from 'react-router';
import NavBar from './NavBar.jsx';
import Sidebar from './Sidebar.jsx';

/**
 * A layout route: the NavBar on top, then the matched page (rendered
 * where <Outlet /> is) with the Sidebar beside it on wide screens.
 * Pages supply only their own content and leave the single <main>
 * landmark to this component.
 */
export default function AppLayout() {
  return (
    <div className="min-h-screen bg-base-200">
      <NavBar />
      <div className="mx-auto flex max-w-5xl gap-4 p-4">
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
        <Sidebar />
      </div>
    </div>
  );
}
