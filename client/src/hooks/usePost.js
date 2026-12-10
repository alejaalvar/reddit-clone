/**
 * @file Creates and exports usePost, a post by its id
 * @module client/src/hooks/usePost.js
 * @author Rachel Lee
 */

import { useQuery } from '@tanstack/react-query';
import { getPost } from '../api/posts.js';

export default function usePost(id) {
  return useQuery({
    queryKey: ['post', id],
    queryFn: () => getPost(id),
    select: (data) => data.post,
    enabled: Boolean(id),
    retry: false,
  });
}
