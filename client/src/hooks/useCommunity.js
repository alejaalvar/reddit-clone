/**
 * @file Creates and exports useCommunity, one community looked up by name
 * @module client/src/hooks/useCommunity.js
 * @author Max Fylan
 */

import { useQuery } from '@tanstack/react-query';
import { getCommunity } from '../api/communities.js';

/**
 * data is the community itself. A 404 (error.response.status) means
 * there is no such community; it isn't retried, since it won't change.
 */
export default function useCommunity(name) {
  return useQuery({
    queryKey: ['community', name],
    queryFn: () => getCommunity(name),
    select: (data) => data.community,
    enabled: Boolean(name),
    retry: (failureCount, error) => error.response?.status !== 404 && failureCount < 2,
  });
}
