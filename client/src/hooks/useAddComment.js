/**
 * @file useAddComment hook
 * @module client/src/hooks/useAddComment.jsx
 * @author Rachel Lee <raclee@pdx.edu>
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addComment } from '../api/posts.js';

export default function useAddComment(postId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body) => addComment(postId, body),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['post', postId],
      });
    },
  });
}
