/**
 * @file Tests the PostPage
 * @module client/src/pages/PostPage.test.jsx
 * @author Rachel Lee
 */

import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
} from 'vitest';
import { screen } from '@testing-library/react';
import { Routes, Route } from 'react-router';

import renderWithProviders from '../test/renderWithProviders.jsx';
import PostPage from './PostPage.jsx';

import * as postsApi from '../api/posts.js';

vi.mock('../api/posts.js');

const post = {
  _id: 'post1',
  title: 'A webdev post',
  body: 'This is a test post.',
  author: {
    _id: 'u1',
    username: 'alice',
  },
  community: {
    _id: 'c1',
    name: 'webdev',
  },
  score: 1,
  upvotes: 1,
  downvotes: 0,
  commentCount: 0,
  createdAt: '2026-12-01T10:00:00.000Z',
  myVote: 0,
};

function renderPost(route) {
  return renderWithProviders(
    <Routes>
      <Route path="/posts/:postId" element={<PostPage />} />
    </Routes>,
    { route },
  );
}

describe('PostPage', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('shows the post when it exists', async () => {
    postsApi.getPost.mockResolvedValue({
      post,
    });

    renderPost('/posts/post1');

    expect(
      await screen.findByText('A webdev post'),
    ).toBeInTheDocument();

    expect(postsApi.getPost).toHaveBeenCalledWith('post1');
  });

  it('shows an empty state when the post does not exist', async () => {
    postsApi.getPost.mockRejectedValue(
      Object.assign(
        new Error('Not found'),
        { response: { status: 404 } },
      ),
    );

    renderPost('/posts/nope');

    expect(
      await screen.findByText(
        'There is no post id nope',
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: 'Back to the home feed',
      }),
    ).toHaveAttribute('href', '/');
  });

  it('shows an error message for non-404 errors', async () => {
    postsApi.getPost.mockRejectedValue(
      Object.assign(
        new Error('Server error'),
        { response: { status: 500 } },
      ),
    );

    renderPost('/posts/post1');

    expect(
      await screen.findByText(
        "Couldn't load this post.",
      ),
    ).toBeInTheDocument();
  });
});
