/**
 * @file Creates and exports HomePage, the feed of posts from every community
 * @module client/src/pages/HomePage.jsx
 * @author Max Fylan
 */

import PostList from '../components/PostList.jsx';
import SortToggle from '../components/SortToggle.jsx';
import useFeed from '../hooks/useFeed.js';
import useSortParam from '../hooks/useSortParam.js';

export default function HomePage() {
  const [sort, setSort] = useSortParam();
  const feed = useFeed({ sort });

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Home</h1>
        <SortToggle sort={sort} onChange={setSort} />
      </div>
      <PostList feed={feed} emptyTitle="No posts yet. Be the first to post!" />
    </>
  );
}
