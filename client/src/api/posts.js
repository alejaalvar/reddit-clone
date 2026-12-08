/**
 * @file Creates and exports helper functions that make post-related API calls
 * @module client/src/api/posts.js
 * @author Max Fylan
 */

import client from './client.js';

// Each call resolves to the response body and rejects with the Axios error.

export async function getPosts({ community, sort, page }) {
  // Axios leaves out params that are undefined
  const res = await client.get('/posts', { params: { community, sort, page } });
  return res.data; // { posts, page, hasMore }
}

export async function createPost({ communityId, title, body }) {
  const res = await client.post('/posts', { communityId, title, body });
  return res.data; // { post }
}
