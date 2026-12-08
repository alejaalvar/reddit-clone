/**
 * @file Tests the CreatePostPage and its PostForm
 * @module client/src/pages/CreatePostPage.test.jsx
 * @author Max Fylan
 */

import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Routes, Route } from 'react-router';
import renderWithProviders from '../test/renderWithProviders.jsx';
import CreatePostPage from './CreatePostPage.jsx';
import * as communitiesApi from '../api/communities.js';
import * as postsApi from '../api/posts.js';

vi.mock('../api/communities.js');
vi.mock('../api/posts.js');

const webdev = {
  _id: 'c1', name: 'webdev', description: '', creator: { _id: 'u1', username: 'alice' },
};
const cooking = {
  _id: 'c2', name: 'cooking', description: '', creator: { _id: 'u1', username: 'alice' },
};

const created = {
  _id: 'post1',
  title: 'Hello',
  community: { _id: 'c1', name: 'webdev' },
  author: { _id: 'u1', username: 'alice' },
};

function renderPage(route) {
  return renderWithProviders(
    <Routes>
      <Route path="/submit" element={<CreatePostPage />} />
      <Route path="/r/:name/submit" element={<CreatePostPage />} />
      <Route path="/r/:name/comments/:postId" element={<h1>The post page</h1>} />
    </Routes>,
    { route },
  );
}

describe('CreatePostPage', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    communitiesApi.getCommunities.mockResolvedValue({
      communities: [cooking, webdev], page: 1, hasMore: false,
    });
  });

  it('asks for a community and a title before contacting the server', async () => {
    renderPage('/submit');
    await screen.findByRole('option', { name: 'r/webdev' });

    await userEvent.click(screen.getByRole('button', { name: 'Post' }));

    expect(screen.getByLabelText('Community')).toHaveAccessibleDescription('Choose a community');
    expect(screen.getByLabelText('Title')).toHaveAccessibleDescription('Title is required');
    expect(postsApi.createPost).not.toHaveBeenCalled();
  });

  it('rejects a title over 300 characters', async () => {
    renderPage('/submit');
    await screen.findByRole('option', { name: 'r/webdev' });
    await userEvent.selectOptions(screen.getByLabelText('Community'), 'c1');
    // paste, not type: 301 keystrokes would be slow
    await userEvent.click(screen.getByLabelText('Title'));
    await userEvent.paste('a'.repeat(301));

    await userEvent.click(screen.getByRole('button', { name: 'Post' }));

    expect(screen.getByLabelText('Title'))
      .toHaveAccessibleDescription('Title must be 300 characters or fewer');
    expect(postsApi.createPost).not.toHaveBeenCalled();
  });

  it('creates the post with the community id, title and body, then opens it', async () => {
    postsApi.createPost.mockResolvedValue({ post: created });
    renderPage('/submit');
    await screen.findByRole('option', { name: 'r/webdev' });

    await userEvent.selectOptions(screen.getByLabelText('Community'), 'c1');
    await userEvent.type(screen.getByLabelText('Title'), 'Hello');
    await userEvent.type(screen.getByLabelText('Body (optional)'), 'First post');
    await userEvent.click(screen.getByRole('button', { name: 'Post' }));

    expect(await screen.findByRole('heading', { name: 'The post page' })).toBeInTheDocument();
    // mutationFn may get extra arguments from TanStack, so look at the first
    expect(postsApi.createPost.mock.calls[0][0])
      .toEqual({ communityId: 'c1', title: 'Hello', body: 'First post' });
  });

  it('preselects the community on /r/:name/submit', async () => {
    communitiesApi.getCommunity.mockResolvedValue({ community: webdev });

    renderPage('/r/webdev/submit');

    expect(await screen.findByRole('heading', { name: 'Create a post' })).toBeInTheDocument();
    await screen.findByRole('option', { name: 'r/webdev' });
    expect(screen.getByLabelText('Community')).toHaveValue('c1');
    expect(communitiesApi.getCommunity).toHaveBeenCalledWith('webdev');
  });

  it('says so on /r/:name/submit when the community does not exist', async () => {
    communitiesApi.getCommunity.mockRejectedValue(
      Object.assign(new Error('Not found'), { response: { status: 404 } }),
    );

    renderPage('/r/nope/submit');

    expect(await screen.findByText('There is no community called r/nope')).toBeInTheDocument();
  });

  it("shows the API's message in a banner when the post is rejected", async () => {
    postsApi.createPost.mockRejectedValue(Object.assign(new Error('Request failed'), {
      response: { status: 404, data: { error: { code: 'NOT_FOUND', message: 'Community not found' } } },
    }));
    renderPage('/submit');
    await screen.findByRole('option', { name: 'r/webdev' });
    await userEvent.selectOptions(screen.getByLabelText('Community'), 'c1');
    await userEvent.type(screen.getByLabelText('Title'), 'Hello');

    await userEvent.click(screen.getByRole('button', { name: 'Post' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Community not found');
  });

  it('keeps asking for pages of communities until it has them all', async () => {
    communitiesApi.getCommunities
      .mockResolvedValueOnce({ communities: [cooking], page: 1, hasMore: true })
      .mockResolvedValueOnce({ communities: [webdev], page: 2, hasMore: false });

    renderPage('/submit');

    expect(await screen.findByRole('option', { name: 'r/webdev' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'r/cooking' })).toBeInTheDocument();
    expect(communitiesApi.getCommunities).toHaveBeenLastCalledWith({ page: 2 });
  });
});
