/**
 * @file Tests the PostCard component
 * @module client/src/components/PostCard.test.jsx
 * @author Max Fylan
 */

import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import renderWithProviders from '../test/renderWithProviders.jsx';
import PostCard from './PostCard.jsx';

// The spec's Post (feed) shape
const post = {
  _id: '6741f2c9a8b3e1d2f4c5a6b7',
  title: 'Hello world',
  author: { _id: 'u1', username: 'alice' },
  community: { _id: 'c1', name: 'webdev' },
  score: 7,
  upvotes: 8,
  downvotes: 1,
  commentCount: 3,
  createdAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  myVote: 0,
};

describe('PostCard', () => {
  it('shows the title as a link to the post page', () => {
    renderWithProviders(<PostCard post={post} />);

    expect(screen.getByRole('link', { name: 'Hello world' }))
      .toHaveAttribute('href', '/r/webdev/comments/6741f2c9a8b3e1d2f4c5a6b7');
  });

  it('shows the community (linked), the author, the age and the score', () => {
    renderWithProviders(<PostCard post={post} />);

    expect(screen.getByRole('link', { name: 'r/webdev' })).toHaveAttribute('href', '/r/webdev');
    expect(screen.getByText(/u\/alice/)).toBeInTheDocument();
    expect(screen.getByText('2h ago')).toBeInTheDocument();
    expect(screen.getByText('Score:').parentElement).toHaveTextContent('Score: 7');
  });

  it.each([
    [0, '0 comments'],
    [1, '1 comment'],
    [3, '3 comments'],
  ])('shows %i comments as "%s", linking to the post page', (commentCount, label) => {
    renderWithProviders(<PostCard post={{ ...post, commentCount }} />);

    expect(screen.getByRole('link', { name: label }))
      .toHaveAttribute('href', '/r/webdev/comments/6741f2c9a8b3e1d2f4c5a6b7');
  });
});
