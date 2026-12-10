/**
 * @file Creates and exports PostPage, the page at /post
 * @module client/src/pages/PostPage.jsx
 * @author Rachel Lee <raclee@pdx.edu>
 */

import { Link, useParams } from 'react-router';
import EmptyState from '../components/EmptyState.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Spinner from '../components/Spinner.jsx';
import usePost from '../hooks/usePost.js';
import PostDetail from '../components/PostDetail.jsx';

export default function PostPage() {
  const { postId } = useParams();
  const post = usePost(postId);

  if (post.isLoading) {
    return <Spinner />;
  }

  if (post.error?.response?.status === 404) {
    return (
      <EmptyState title={`There is no post id ${postId}`}>
        <Link to="/">Back to the home feed</Link>
      </EmptyState>
    );
  }

  if (post.error) {
    return (
      <ErrorMessage
        message="Couldn't load this post."
        onRetry={post.refetch}
      />
    );
  }

  return (
    <PostDetail post={post.data} />
  );
}
