/**
 * @file Creates and exports PostList, a feed with its loading, error and empty states
 * @module client/src/components/PostList.jsx
 * @author Max Fylan
 */

import EmptyState from './EmptyState.jsx';
import ErrorMessage from './ErrorMessage.jsx';
import LoadMoreButton from './LoadMoreButton.jsx';
import PostCard from './PostCard.jsx';
import Spinner from './Spinner.jsx';

/** feed is what useFeed returns. */
export default function PostList({ feed, emptyTitle = 'No posts yet' }) {
  const {
    posts, isLoading, error, refetch, hasNextPage, fetchNextPage, isFetchingNextPage,
  } = feed;

  if (isLoading) return <Spinner />;
  if (error) return <ErrorMessage message="Couldn't load posts." onRetry={refetch} />;
  if (posts.length === 0) return <EmptyState title={emptyTitle} />;

  return (
    <div className="flex flex-col gap-3">
      <ul className="flex flex-col gap-3">
        {posts.map((post) => (
          <li key={post._id}><PostCard post={post} /></li>
        ))}
      </ul>
      {hasNextPage && (
        <LoadMoreButton onClick={() => fetchNextPage()} isLoading={isFetchingNextPage} />
      )}
    </div>
  );
}
