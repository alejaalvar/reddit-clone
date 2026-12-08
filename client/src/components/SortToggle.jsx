/**
 * @file Creates and exports SortToggle, the New / Top switch for a feed
 * @module client/src/components/SortToggle.jsx
 * @author Max Fylan
 */

const OPTIONS = [
  ['new', 'New'],
  ['top', 'Top'],
];

/**
 * sort is 'new' or 'top'; onChange(sort) is called with the other one.
 * aria-pressed tells screen readers which button is on.
 */
export default function SortToggle({ sort, onChange }) {
  return (
    <div className="join" role="group" aria-label="Sort posts">
      {OPTIONS.map(([value, label]) => (
        <button
          key={value}
          type="button"
          className={`btn btn-sm join-item ${sort === value ? 'btn-active' : ''}`}
          aria-pressed={sort === value}
          onClick={() => onChange(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
