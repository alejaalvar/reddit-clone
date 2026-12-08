/**
 * @file Creates and exports TimeAgo, a relative time such as "3h ago"
 * @module client/src/components/TimeAgo.jsx
 * @author Max Fylan
 */

const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
// Largest first; months and years are approximate, which is fine for "ago"
const UNITS = [
  ['y', 365 * DAY],
  ['mo', 30 * DAY],
  ['d', DAY],
  ['h', HOUR],
  ['m', MINUTE],
];

/** "3h ago", "5d ago", or "just now" under a minute (or if the clock is ahead). */
export function formatTimeAgo(date, now = Date.now()) {
  const seconds = Math.floor((now - new Date(date).getTime()) / 1000);
  const unit = UNITS.find(([, size]) => seconds >= size);
  if (!unit) return 'just now';
  const [label, size] = unit;
  return `${Math.floor(seconds / size)}${label} ago`;
}

/** date is an ISO string such as createdAt. The exact time is the tooltip. */
export default function TimeAgo({ date }) {
  return (
    <time dateTime={date} title={new Date(date).toLocaleString()}>
      {formatTimeAgo(date)}
    </time>
  );
}
