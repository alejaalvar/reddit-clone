/**
 * @file Tests the CommentForm
 * @module client/src/components/CommentForm.test.jsx
 * @author Rachel Lee
 */

import {
  describe,
  it,
  expect,
  vi,
} from 'vitest';
import {
  render,
  screen,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import CommentForm from './CommentForm.jsx';

describe('CommentForm', () => {
  it('submits the comment body', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(
      <CommentForm
        onSubmit={onSubmit}
        isLoading={false}
      />,
    );

    const textarea = screen.getByRole('textbox');

    await user.type(
      textarea,
      'Hello world',
    );

    await user.click(
      screen.getByRole('button', {
        name: /comment/i,
      }),
    );

    expect(onSubmit).toHaveBeenCalledWith(
      'Hello world',
    );
  });

  it('does not submit an empty comment', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(
      <CommentForm
        onSubmit={onSubmit}
        isLoading={false}
      />,
    );

    await user.click(
      screen.getByRole('button', {
        name: /comment/i,
      }),
    );

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('clears the textarea after submit', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(
      <CommentForm
        onSubmit={onSubmit}
        isLoading={false}
      />,
    );

    const textarea = screen.getByRole('textbox');

    await user.type(
      textarea,
      'New comment',
    );

    await user.click(
      screen.getByRole('button', {
        name: /comment/i,
      }),
    );

    expect(textarea).toHaveValue('');
  });
});
