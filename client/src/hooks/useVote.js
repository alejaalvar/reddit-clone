/**
 * @file useVote hook
 * @module client/src/hooks/useVote.jsx
 * @author Rachel Lee <raclee@pdx.edu>
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

import { votePost } from '../api/posts.js';

export default function useVote(postId) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (value) => votePost(postId, value),

    onSuccess: (data) => {
      queryClient.setQueryData(['post', postId], (oldPost) => {
        if (!oldPost) return oldPost;

        return {
          ...oldPost,
          score: data.score,
          upvotes: data.upvotes,
          downvotes: data.downvotes,
          myVote: data.myVote,
        };
      });

      queryClient.invalidateQueries({
        queryKey: ['posts'],
      });
    },

    onError: (error) => {
      if (error.response?.status === 401) {
        navigate('/login');
      }
    },
  });
}
