/**
 * @file Tests the CommentList
 * @module client/src/components/CommentList.test.jsx
 * @author Rachel Lee
 */

import {
  describe,
  it,
  expect,
} from 'vitest';
import { render, screen } from '@testing-library/react';

import CommentList from './CommentList.jsx';

describe('CommentList', () => {
  it('renders comments', () => {
    const comments = [
      {
        _id: 'c1',
        body: 'First comment',
        author: {
          username: 'alice',
        },
        createdAt: '2026-12-01T10:00:00.000Z',
      },
      {
        _id: 'c2',
        body: 'Second comment',
        author: {
          username: 'bob',
        },
        createdAt: '2026-12-02T10:00:00.000Z',
      },
    ];

    render(
      <CommentList comments={comments} />,
    );

    expect(
      screen.getByText('First comment'),
    ).toBeInTheDocument();

    expect(
      screen.getByText('Second comment'),
    ).toBeInTheDocument();
  });

  it('shows the empty state when there are no comments', () => {
    render(
      <CommentList comments={[]} />,
    );

    expect(
      screen.getByText('No comments yet'),
    ).toBeInTheDocument();
  });

  it('shows the empty state when comments are undefined', () => {
    render(
      <CommentList />,
    );

    expect(
      screen.getByText('No comments yet'),
    ).toBeInTheDocument();
  });
});
