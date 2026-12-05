/**
 * @file Tests the HomePage
 * @module client/src/pages/HomePage.test.jsx
 * @author Max Fylan
 */

import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import renderWithProviders from '../test/renderWithProviders.jsx';
import HomePage from './HomePage.jsx';
import * as postsApi from '../api/posts.js';

vi.mock('../api/posts.js');

const makePost = (n) => ({
  _id: `post${n}`,
  title: `Post ${n}`,
  author: { _id: 'u1', username: 'alice' },
  community: { _id: 'c1', name: 'webdev' },
  score: n,
  upvotes: n,
  downvotes: 0,
  commentCount: 0,
  createdAt: '2026-12-01T10:00:00.000Z',
  myVote: 0,
});

const page = (posts, pageNumber = 1, hasMore = false) => ({ posts, page: pageNumber, hasMore });

describe('HomePage', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('lists posts from every community, newest first by default', async () => {
    postsApi.getPosts.mockResolvedValue(page([makePost(1), makePost(2)]));

    renderWithProviders(<HomePage />);

    expect(await screen.findByRole('link', { name: 'Post 1' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Post 2' })).toBeInTheDocument();
    expect(postsApi.getPosts).toHaveBeenCalledWith(
      expect.objectContaining({ community: undefined, sort: 'new', page: 1 }),
    );
  });

  it('asks the API for the Top sort when Top is pressed', async () => {
    postsApi.getPosts.mockResolvedValue(page([makePost(1)]));
    renderWithProviders(<HomePage />);
    await screen.findByRole('link', { name: 'Post 1' });

    await userEvent.click(screen.getByRole('button', { name: 'Top' }));

    expect(await screen.findByRole('button', { name: 'Top' })).toHaveAttribute('aria-pressed', 'true');
    expect(postsApi.getPosts).toHaveBeenLastCalledWith(expect.objectContaining({ sort: 'top' }));
  });

  it('starts on Top when the URL says ?sort=top, so a reload keeps the sort', async () => {
    postsApi.getPosts.mockResolvedValue(page([makePost(1)]));

    renderWithProviders(<HomePage />, { route: '/?sort=top' });

    expect(await screen.findByRole('link', { name: 'Post 1' })).toBeInTheDocument();
    expect(postsApi.getPosts).toHaveBeenCalledWith(expect.objectContaining({ sort: 'top' }));
    expect(screen.getByRole('button', { name: 'Top' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('loads the next page and adds its posts when Load more is clicked', async () => {
    postsApi.getPosts
      .mockResolvedValueOnce(page([makePost(1)], 1, true))
      .mockResolvedValueOnce(page([makePost(2)], 2, false));
    renderWithProviders(<HomePage />);

    await userEvent.click(await screen.findByRole('button', { name: 'Load more' }));

    expect(await screen.findByRole('link', { name: 'Post 2' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Post 1' })).toBeInTheDocument();
    expect(postsApi.getPosts).toHaveBeenLastCalledWith(expect.objectContaining({ page: 2 }));
    expect(screen.queryByRole('button', { name: 'Load more' })).not.toBeInTheDocument();
  });

  it('has no Load more button when there is only one page', async () => {
    postsApi.getPosts.mockResolvedValue(page([makePost(1)]));

    renderWithProviders(<HomePage />);

    await screen.findByRole('link', { name: 'Post 1' });
    expect(screen.queryByRole('button', { name: 'Load more' })).not.toBeInTheDocument();
  });

  it('shows an empty state when there are no posts', async () => {
    postsApi.getPosts.mockResolvedValue(page([]));

    renderWithProviders(<HomePage />);

    expect(await screen.findByText(/No posts yet/)).toBeInTheDocument();
  });

  it('shows an error with a Retry button that tries again', async () => {
    postsApi.getPosts
      .mockRejectedValueOnce(new Error('Network Error'))
      .mockResolvedValueOnce(page([makePost(1)]));
    renderWithProviders(<HomePage />);

    expect(await screen.findByRole('alert')).toHaveTextContent("Couldn't load posts.");
    await userEvent.click(screen.getByRole('button', { name: 'Retry' }));

    expect(await screen.findByRole('link', { name: 'Post 1' })).toBeInTheDocument();
  });
});
