/**
 * @file Creates and exports useCommunities, the paged list of every community
 * @module client/src/hooks/useCommunities.js
 * @author Max Fylan
 */

import { useInfiniteQuery } from '@tanstack/react-query';
import { getCommunities } from '../api/communities.js';

export default function useCommunities() {
  const query = useInfiniteQuery({
    queryKey: ['communities'],
    queryFn: ({ pageParam }) => getCommunities({ page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.page + 1 : undefined),
  });

  return {
    communities: query.data?.pages.flatMap((page) => page.communities) ?? [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    hasNextPage: query.hasNextPage,
    fetchNextPage: query.fetchNextPage,
    isFetchingNextPage: query.isFetchingNextPage,
  };
}
