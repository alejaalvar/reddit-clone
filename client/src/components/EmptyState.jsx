/**
 * @file Creates and exports EmptyState, the "nothing here" state for data pages
 * @module client/src/components/EmptyState.jsx
 * @author Max Fylan
 */

/** A title, plus anything useful under it (children), such as a link. */
export default function EmptyState({ title, children }) {
  return (
    <div className="rounded-box bg-base-100 p-8 text-center">
      <p className="font-medium">{title}</p>
      {children}
    </div>
  );
}
