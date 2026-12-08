/**
 * @file Creates and exports ErrorMessage, the error state for data pages
 * @module client/src/components/ErrorMessage.jsx
 * @author Max Fylan
 */

/**
 * An error banner with an optional Retry button (onRetry). Unlike
 * FormError, which sits inside forms, this fills in for data that
 * could not be loaded.
 */
export default function ErrorMessage({ message, onRetry }) {
  return (
    <div role="alert" className="alert alert-error alert-soft">
      <span>{message}</span>
      {onRetry && (
        <button type="button" className="btn btn-sm" onClick={() => onRetry()}>
          Retry
        </button>
      )}
    </div>
  );
}
