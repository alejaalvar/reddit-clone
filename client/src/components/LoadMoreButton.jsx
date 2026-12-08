/**
 * @file Creates and exports LoadMoreButton, which asks for the next page of a list
 * @module client/src/components/LoadMoreButton.jsx
 * @author Max Fylan
 */

export default function LoadMoreButton({ onClick, isLoading = false }) {
  return (
    <button
      type="button"
      className="btn btn-block"
      onClick={onClick}
      disabled={isLoading}
      aria-busy={isLoading}
    >
      {isLoading && <span className="loading loading-spinner" aria-hidden="true" />}
      Load more
    </button>
  );
}
