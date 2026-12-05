/**
 * @file Creates and exports CommunityPage, one community's header and feed
 * @module client/src/pages/CommunityPage.jsx
 * @author Max Fylan
 */

import { Link, useParams } from 'react-router';
import CommunityHeader from '../components/CommunityHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import PostList from '../components/PostList.jsx';
import SortToggle from '../components/SortToggle.jsx';
import Spinner from '../components/Spinner.jsx';
import useCommunity from '../hooks/useCommunity.js';
import useFeed from '../hooks/useFeed.js';
import useSortParam from '../hooks/useSortParam.js';

export default function CommunityPage() {
  // Names are stored lowercase, so /r/WebDev and /r/webdev are one community
  const name = useParams().name.toLowerCase();
  const [sort, setSort] = useSortParam();
  const community = useCommunity(name);
  // The feed waits until we know the community exists
  const feed = useFeed({ community: name, sort, enabled: Boolean(community.data) });

  if (community.isLoading) return <Spinner />;
  if (community.error?.response?.status === 404) {
    return (
      <EmptyState title={`There is no community called r/${name}`}>
        <Link to="/" className="link">Back to the home feed</Link>
      </EmptyState>
    );
  }
  if (community.error) {
    return <ErrorMessage message="Couldn't load this community." onRetry={community.refetch} />;
  }

  return (
    <>
      <CommunityHeader community={community.data} />
      <div className="mb-4 flex items-center justify-between">
        <SortToggle sort={sort} onChange={setSort} />
        <Link to={`/r/${name}/submit`} className="btn btn-primary btn-sm">Create post</Link>
      </div>
      <PostList feed={feed} emptyTitle="No posts in this community yet" />
    </>
  );
}
