/**
 * @file For the text area of the comment
 * @module client/src/components/TextAreaField.jsx
 * @author Rachel Lee <raclee@pdx.edu>
 */

import { useId } from 'react';

export default function TextAreaField({
  label,
  name,
  value,
  onChange,
  hint,
  error,
  rows = 4,
}) {
  const id = useId();
  const noteId = `${id}-note`;
  const note = error || hint;

  return (
    <fieldset className="fieldset">
      <label htmlFor={id} className="fieldset-legend">
        {label}
      </label>

      <textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? noteId : undefined}
        className={`textarea w-full ${error ? 'textarea-error' : ''}`}
      />

      {note && (
        <p
          id={noteId}
          className={`label ${error ? 'text-error' : ''}`}
        >
          {note}
        </p>
      )}
    </fieldset>
  );
}
