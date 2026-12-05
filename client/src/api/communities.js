/**
 * @file Creates and exports helper functions that make community-related API calls
 * @module client/src/api/communities.js
 * @author Max Fylan
 */

import client from './client.js';

// Each call resolves to the response body and rejects with the Axios error.

export async function getCommunities({ page }) {
  const res = await client.get('/communities', { params: { page } });
  return res.data; // { communities, page, hasMore }
}

export async function getCommunity(name) {
  const res = await client.get(`/communities/${encodeURIComponent(name)}`);
  return res.data; // { community }
}

export async function createCommunity({ name, description }) {
  const res = await client.post('/communities', { name, description });
  return res.data; // { community }
}
