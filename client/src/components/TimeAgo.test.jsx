/**
 * @file Tests the TimeAgo component and formatTimeAgo
 * @module client/src/components/TimeAgo.test.jsx
 * @author Max Fylan
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import TimeAgo, { formatTimeAgo } from './TimeAgo.jsx';

const NOW = new Date('2026-12-04T12:00:00.000Z').getTime();
const ago = (seconds) => new Date(NOW - seconds * 1000).toISOString();

describe('formatTimeAgo', () => {
  it.each([
    [10, 'just now'],
    [59, 'just now'],
    [60, '1m ago'],
    [3 * 60 + 30, '3m ago'],
    [3600, '1h ago'],
    [5 * 3600, '5h ago'],
    [24 * 3600, '1d ago'],
    [6 * 24 * 3600, '6d ago'],
    [45 * 24 * 3600, '1mo ago'],
    [400 * 24 * 3600, '1y ago'],
  ])('shows %i seconds ago as "%s"', (seconds, expected) => {
    expect(formatTimeAgo(ago(seconds), NOW)).toBe(expected);
  });

  it('says "just now" for a time in the future (a clock that runs ahead)', () => {
    expect(formatTimeAgo(ago(-120), NOW)).toBe('just now');
  });
});

describe('TimeAgo', () => {
  it('renders a <time> element carrying the exact timestamp', () => {
    const date = new Date(Date.now() - 2 * 3600 * 1000).toISOString();
    render(<TimeAgo date={date} />);

    const time = screen.getByText('2h ago');
    expect(time.tagName).toBe('TIME');
    expect(time).toHaveAttribute('datetime', date);
  });
});
