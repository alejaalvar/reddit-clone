/**
 * @file Creates and exports useCreateCommunity, which creates a community and opens it
 * @module client/src/hooks/useCreateCommunity.js
 * @author Max Fylan
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { createCommunity } from '../api/communities.js';
import { communityPath } from '../utils/paths.js';

/**
 * Call mutateAsync({ name, description }). On success the community list
 * is marked stale and the person goes to the new community's page.
 */
export default function useCreateCommunity() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: createCommunity,
    onSuccess: ({ community }) => {
      queryClient.invalidateQueries({ queryKey: ['communities'] });
      navigate(communityPath(community.name));
    },
  });
}
