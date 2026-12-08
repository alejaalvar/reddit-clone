/**
 * @file Tests the CommunityPage
 * @module client/src/pages/CommunityPage.test.jsx
 * @author Max Fylan
 */

import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { screen } from '@testing-library/react';
import { Routes, Route } from 'react-router';
import renderWithProviders from '../test/renderWithProviders.jsx';
import CommunityPage from './CommunityPage.jsx';
import * as communitiesApi from '../api/communities.js';
import * as postsApi from '../api/posts.js';

vi.mock('../api/communities.js');
vi.mock('../api/posts.js');

const webdev = {
  _id: 'c1',
  name: 'webdev',
  description: 'Web development talk',
  creator: { _id: 'u1', username: 'alice' },
  createdAt: '2026-11-20T10:00:00.000Z',
};

const post = {
  _id: 'post1',
  title: 'A webdev post',
  author: { _id: 'u1', username: 'alice' },
  community: { _id: 'c1', name: 'webdev' },
  score: 1,
  upvotes: 1,
  downvotes: 0,
  commentCount: 0,
  createdAt: '2026-12-01T10:00:00.000Z',
  myVote: 0,
};

function renderCommunity(route) {
  return renderWithProviders(
    <Routes><Route path="/r/:name" element={<CommunityPage />} /></Routes>,
    { route },
  );
}

describe('CommunityPage', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('shows the community header and only that community\'s posts', async () => {
    communitiesApi.getCommunity.mockResolvedValue({ community: webdev });
    postsApi.getPosts.mockResolvedValue({ posts: [post], page: 1, hasMore: false });

    renderCommunity('/r/webdev');

    expect(await screen.findByRole('heading', { name: 'r/webdev' })).toBeInTheDocument();
    expect(screen.getByText('Web development talk')).toBeInTheDocument();
    expect(screen.getByText('Created by u/alice')).toBeInTheDocument();
    expect(await screen.findByRole('link', { name: 'A webdev post' })).toBeInTheDocument();
    expect(postsApi.getPosts).toHaveBeenCalledWith(expect.objectContaining({ community: 'webdev' }));
    expect(screen.getByRole('link', { name: 'Create post' })).toHaveAttribute('href', '/r/webdev/submit');
  });

  it('looks the community up in lowercase, since names are stored that way', async () => {
    communitiesApi.getCommunity.mockResolvedValue({ community: webdev });
    postsApi.getPosts.mockResolvedValue({ posts: [], page: 1, hasMore: false });

    renderCommunity('/r/WebDev');

    await screen.findByRole('heading', { name: 'r/webdev' });
    expect(communitiesApi.getCommunity).toHaveBeenCalledWith('webdev');
  });

  it('says so when the community does not exist, without asking for its posts', async () => {
    communitiesApi.getCommunity.mockRejectedValue(
      Object.assign(new Error('Not found'), { response: { status: 404 } }),
    );

    renderCommunity('/r/nope');

    expect(await screen.findByText('There is no community called r/nope')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to the home feed' })).toHaveAttribute('href', '/');
    expect(postsApi.getPosts).not.toHaveBeenCalled();
  });
});
