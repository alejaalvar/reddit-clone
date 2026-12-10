/**
 * @file Form for commenting
 * @module client/src/components/CommentForm.jsx
 * @author Rachel Lee <raclee@pdx.edu>
 */

import { useState } from 'react';

import TextAreaField from './TextAreaField.jsx';
import SubmitButton from './SubmitButton.jsx';

export default function CommentForm({ onSubmit, isLoading }) {
  const [body, setBody] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    const text = body.trim();

    if (!text) return;

    onSubmit(text);
    setBody('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <TextAreaField
        label="Add a comment"
        name="comment"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <SubmitButton
        disabled={isLoading}
        busy={isLoading}
      >
        Comment
      </SubmitButton>
    </form>
  );
}
