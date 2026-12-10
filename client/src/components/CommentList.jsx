/**
 * @file CommentList Component
 * @module client/src/components/CommentList.jsx
 * @author Rachel Lee <raclee@pdx.edu>
 */

import EmptyState from './EmptyState.jsx';
import CommentItem from './CommentItem.jsx';

export default function CommentList({ comments = [] }) {
  if (!comments.length) {
    return (
      <EmptyState title="No comments yet" />
    );
  }

  return (
    <section className="space-y-4">
      {comments.map((comment) => (
        <CommentItem
          key={comment._id}
          comment={comment}
        />
      ))}
    </section>
  );
}
