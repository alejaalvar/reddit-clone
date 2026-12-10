/**
 * @file Tests the VoteArrows
 * @module client/src/components/VoteArrows.test.jsx
 * @author Rachel Lee
 */

import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
} from 'vitest';
import {
  render,
  screen,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import VoteArrows from './VoteArrows.jsx';
import useVote from '../hooks/useVote.js';

vi.mock('../hooks/useVote.js');

describe('VoteArrows', () => {
  const mutate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    useVote.mockReturnValue({
      mutate,
      isPending: false,
    });
  });

  it('upvotes when not already upvoted', async () => {
    const user = userEvent.setup();

    render(
      <VoteArrows
        post={{
          _id: 'p1',
          score: 10,
          myVote: 0,
        }}
      />,
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Upvote',
      }),
    );

    expect(mutate).toHaveBeenCalledWith(1);
  });

  it('removes an upvote when already upvoted', async () => {
    const user = userEvent.setup();

    render(
      <VoteArrows
        post={{
          _id: 'p1',
          score: 10,
          myVote: 1,
        }}
      />,
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Upvote',
      }),
    );

    expect(mutate).toHaveBeenCalledWith(0);
  });

  it('downvotes when not already downvoted', async () => {
    const user = userEvent.setup();

    render(
      <VoteArrows
        post={{
          _id: 'p1',
          score: 10,
          myVote: 0,
        }}
      />,
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Downvote',
      }),
    );

    expect(mutate).toHaveBeenCalledWith(-1);
  });

  it('removes a downvote when already downvoted', async () => {
    const user = userEvent.setup();

    render(
      <VoteArrows
        post={{
          _id: 'p1',
          score: 10,
          myVote: -1,
        }}
      />,
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Downvote',
      }),
    );

    expect(mutate).toHaveBeenCalledWith(0);
  });

  it('shows the score', () => {
    render(
      <VoteArrows
        post={{
          _id: 'p1',
          score: 42,
          myVote: 0,
        }}
      />,
    );

    expect(
      screen.getByText('42'),
    ).toBeInTheDocument();
  });
});
