/**
 * @file For each comment in CommentList
 * @module client/src/component/CommentItem.jsx
 * @author Rachel Lee <raclee@pdx.edu>
 */

import TimeAgo from './TimeAgo.jsx';

export default function CommentItem({ comment }) {
  return (
    <article className="card bg-base-100 border p-4">
      <div className="flex gap-2 text-sm text-base-content/70">
        <span>
          u/
          {comment.author.username}
        </span>

        <TimeAgo date={comment.createdAt} />
      </div>

      <p className="mt-2 whitespace-pre-wrap">
        {comment.body}
      </p>
    </article>
  );
}
