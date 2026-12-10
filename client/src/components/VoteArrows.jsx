/**
 * @file Vote arrow component
 * @module client/src/components/VoteArrows.jsx
 * @author Rachel Lee <raclee@pdx.edu>
 */

import useVote from '../hooks/useVote.js';

export default function VoteArrows({ post }) {
  const vote = useVote(post._id);

  function handleUpvote() {
    vote.mutate(post.myVote === 1 ? 0 : 1);
  }

  function handleDownvote() {
    vote.mutate(post.myVote === -1 ? 0 : -1);
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleUpvote}
        disabled={vote.isPending}
        aria-label="Upvote"
        className={`btn btn-sm btn-ghost ${
          post.myVote === 1 ? 'text-primary' : ''
        }`}
      >
        ▲
      </button>

      <span className="font-semibold">
        {post.score}
      </span>

      <button
        type="button"
        onClick={handleDownvote}
        disabled={vote.isPending}
        aria-label="Downvote"
        className={`btn btn-sm btn-ghost ${
          post.myVote === -1 ? 'text-error' : ''
        }`}
      >
        ▼
      </button>
    </div>
  );
}
