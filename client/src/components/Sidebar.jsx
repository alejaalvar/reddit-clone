/**
 * @file Creates and exports Sidebar, the list of communities beside every page
 * @module client/src/components/Sidebar.jsx
 * @author Max Fylan
 */

import { Link } from 'react-router';
import useCommunities from '../hooks/useCommunities.js';
import { useAuth } from '../hooks/useAuth.jsx';
import { communityPath } from '../utils/paths.js';
import ErrorMessage from './ErrorMessage.jsx';
import LoadMoreButton from './LoadMoreButton.jsx';
import Spinner from './Spinner.jsx';

/**
 * Every community as a link, plus a Create community link for logged-in
 * people. Only on wide screens (a phone has no room beside the page).
 *
 * Not a <nav>, and the title is not a heading: the NavBar is the page's
 * one navigation landmark, and pages own the headings.
 */
export default function Sidebar() {
  const { status } = useAuth();
  const {
    communities, isLoading, error, refetch, hasNextPage, fetchNextPage, isFetchingNextPage,
  } = useCommunities();

  let list;
  if (isLoading) {
    list = <Spinner />;
  } else if (error) {
    list = <ErrorMessage message="Couldn't load communities." onRetry={refetch} />;
  } else if (communities.length === 0) {
    list = <p className="text-sm text-base-content/70">No communities yet</p>;
  } else {
    list = (
      <ul className="menu w-full p-0">
        {communities.map((community) => (
          <li key={community._id}>
            <Link to={communityPath(community.name)}>{`r/${community.name}`}</Link>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <aside aria-label="Communities" className="hidden w-64 shrink-0 lg:block">
      <div className="card bg-base-100 shadow-sm">
        <div className="card-body gap-3 p-4">
          <p className="font-semibold">Communities</p>
          {status === 'authed' && (
            <Link to="/communities/new" className="btn btn-primary btn-sm">Create community</Link>
          )}
          {list}
          {hasNextPage && (
            <LoadMoreButton onClick={() => fetchNextPage()} isLoading={isFetchingNextPage} />
          )}
        </div>
      </div>
    </aside>
  );
}
