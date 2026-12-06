/**
 * @file Creates and exports Spinner, the loading state for data pages
 * @module client/src/components/Spinner.jsx
 * @author Max Fylan
 */

export default function Spinner() {
  return (
    <div role="status" className="flex justify-center p-8">
      <span className="loading loading-spinner loading-lg" aria-hidden="true" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
