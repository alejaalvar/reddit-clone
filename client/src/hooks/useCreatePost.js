/**
 * @file Creates and exports useCreatePost, which creates a post and opens it
 * @module client/src/hooks/useCreatePost.js
 * @author Max Fylan
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { createPost } from '../api/posts.js';
import { postPath } from '../utils/paths.js';

/**
 * Call mutateAsync({ communityId, title, body }). On success every feed
 * is marked stale and the person goes to the new post's page. Errors are
 * not caught here: they reach useForm, which shows them.
 */
export default function useCreatePost() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: createPost,
    onSuccess: ({ post }) => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      navigate(postPath(post));
    },
  });
}
