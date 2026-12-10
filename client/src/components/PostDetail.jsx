/**
 * @file Post Details for PostPage
 * @module client/src/components/PostDetail.jsx
 * @author Rachel Lee <raclee@pdx.edu>
 */

import EmptyState from './EmptyState.jsx';
import CommentForm from './CommentForm.jsx';
import CommentList from './CommentList.jsx';
import VoteArrows from './VoteArrows.jsx';
import PostMeta from './PostMeta.jsx';
import useAddComment from '../hooks/useAddComment.js';

export default function PostDetail({ post }) {
  const addComment = useAddComment(post._id);

  if (!post) {
    return null;
  }

  return (
    <article>
      <VoteArrows post={post} />

      <PostMeta post={post} />

      <h1>{post.title}</h1>

      <div style={{ whiteSpace: 'pre-wrap' }}>
        {post.body}
      </div>

      <CommentForm
        onSubmit={(body) => addComment.mutate(body)}
        isLoading={addComment.isPending}
      />

      {post.comments?.length ? (
        <CommentList comments={post.comments} />
      ) : (
        <EmptyState title="No comments yet" />
      )}
    </article>
  );
}
