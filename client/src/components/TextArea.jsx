/**
 * @file Creates and exports TextArea, the labelled multi-line input
 * @module client/src/components/TextArea.jsx
 * @author Max Fylan
 */

import { useId } from 'react';

/**
 * TextField's twin for long text: label, textarea, then one line under it
 * showing the error when there is one and the hint otherwise. With
 * maxLength, a counter ("12/500") shows on the right. The counter only
 * informs; the form's validate() enforces the limit, so the message
 * matches every other field's.
 * Any other prop (rows, placeholder, ...) goes onto the <textarea>.
 */
export default function TextArea({
  label, name, value, onChange, hint, error, maxLength, ...textareaProps
}) {
  const id = useId();
  const noteId = `${id}-note`;
  const note = error || hint;

  return (
    <fieldset className="fieldset">
      <label htmlFor={id} className="fieldset-legend">{label}</label>
      <textarea
        // Pass-through is the point of a shared field component
        // eslint-disable-next-line react/jsx-props-no-spreading
        {...textareaProps}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? noteId : undefined}
        className={`textarea w-full ${error ? 'textarea-error' : ''}`}
      />
      <div className="flex justify-between gap-2">
        {note && <p id={noteId} className={`label ${error ? 'text-error' : ''}`}>{note}</p>}
        {maxLength && (
          <p className="label ml-auto" aria-hidden="true">{`${value.length}/${maxLength}`}</p>
        )}
      </div>
    </fieldset>
  );
}
