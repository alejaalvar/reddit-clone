/**
 * @file Creates and exports PostMeta, the "r/community · u/author · 3h ago" line
 * @module client/src/components/PostMeta.jsx
 * @author Max Fylan
 */

import { Link } from 'react-router';
import { communityPath } from '../utils/paths.js';
import TimeAgo from './TimeAgo.jsx';

/** post is the spec's Post (feed) shape, with author and community populated. */
export default function PostMeta({ post }) {
  return (
    <p className="text-sm text-base-content/70">
      <Link to={communityPath(post.community.name)} className="link link-hover font-medium">
        {`r/${post.community.name}`}
      </Link>
      {` · u/${post.author.username} · `}
      <TimeAgo date={post.createdAt} />
    </p>
  );
}
