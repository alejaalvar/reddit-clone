/**
 * @file Creates and exports PostCard, one row of a feed
 * @module client/src/components/PostCard.jsx
 * @author Max Fylan
 */

import { Link } from 'react-router';
import { postPath } from '../utils/paths.js';
import PostMeta from './PostMeta.jsx';

/**
 * The score, who posted it and where, the title (a link to the post
 * page) and the comment count. post is the spec's Post (feed) shape.
 */
export default function PostCard({ post }) {
  const comments = post.commentCount === 1 ? '1 comment' : `${post.commentCount} comments`;

  return (
    <article className="card bg-base-100 shadow-sm">
      <div className="card-body flex-row gap-4 p-4">
        {/* TODO: swap for <VoteArrows postId score myVote onChange /> when it lands */}
        <div className="flex w-10 shrink-0 items-center justify-center text-lg font-semibold">
          <span className="sr-only">Score: </span>
          {post.score}
        </div>
        <div className="min-w-0 flex-1">
          <PostMeta post={post} />
          <h2 className="card-title break-words text-lg">
            <Link to={postPath(post)} className="link link-hover">{post.title}</Link>
          </h2>
          <Link to={postPath(post)} className="link link-hover text-sm">{comments}</Link>
        </div>
      </div>
    </article>
  );
}
