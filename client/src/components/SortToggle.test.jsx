/**
 * @file Tests the SortToggle component
 * @module client/src/components/SortToggle.test.jsx
 * @author Max Fylan
 */

import {
  describe, it, expect, vi,
} from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SortToggle from './SortToggle.jsx';

describe('SortToggle', () => {
  it('marks the current sort as pressed', () => {
    render(<SortToggle sort="top" onChange={() => {}} />);

    expect(screen.getByRole('button', { name: 'Top' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'New' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('reports the sort that was clicked', async () => {
    const onChange = vi.fn();
    render(<SortToggle sort="new" onChange={onChange} />);

    await userEvent.click(screen.getByRole('button', { name: 'Top' }));

    expect(onChange).toHaveBeenCalledWith('top');
  });
});
