/**
 * @file Creates and exports useFeed, the paged list of posts for the home or a community feed
 * @module client/src/hooks/useFeed.js
 * @author Max Fylan
 */

import { useInfiniteQuery } from '@tanstack/react-query';
import { getPosts } from '../api/posts.js';

/**
 * community is a community name, or null for the home feed; sort is
 * 'new' or 'top'. The next page is page + 1 while the API says hasMore.
 * The cache key ['posts', community, sort] is shared with the other hooks.
 */
export default function useFeed({ community = null, sort = 'new', enabled = true } = {}) {
  const query = useInfiniteQuery({
    queryKey: ['posts', community, sort],
    queryFn: ({ pageParam }) => getPosts({
      community: community ?? undefined,
      sort,
      page: pageParam,
    }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.page + 1 : undefined),
    enabled,
  });

  return {
    posts: query.data?.pages.flatMap((page) => page.posts) ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    hasNextPage: query.hasNextPage,
    fetchNextPage: query.fetchNextPage,
    isFetchingNextPage: query.isFetchingNextPage,
  };
}
