/**
 * @file Creates and exports PostForm, the form that creates a post
 * @module client/src/components/PostForm.jsx
 * @author Max Fylan
 */

import useCreatePost from '../hooks/useCreatePost.js';
import useForm from '../hooks/useForm.js';
import CommunitySelect from './CommunitySelect.jsx';
import FormError from './FormError.jsx';
import SubmitButton from './SubmitButton.jsx';
import TextArea from './TextArea.jsx';
import TextField from './TextField.jsx';

// The same limits as models/Post.js
const TITLE_MAX = 300;
const BODY_MAX = 40000;

function validate({ communityId, title, body }) {
  const errors = {};
  if (!communityId) errors.communityId = 'Choose a community';
  if (!title.trim()) errors.title = 'Title is required';
  else if (title.length > TITLE_MAX) errors.title = `Title must be ${TITLE_MAX} characters or fewer`;
  if (body.length > BODY_MAX) errors.body = `Body must be ${BODY_MAX} characters or fewer`;
  return errors;
}

/**
 * Community, title and an optional body, sent with useCreatePost, which
 * opens the new post on success. initialCommunityId preselects the
 * community (the /r/:name/submit page passes the one it loaded).
 */
export default function PostForm({ initialCommunityId = '' }) {
  const createPost = useCreatePost();
  const {
    values, errors, formError, isSubmitting, handleChange, handleSubmit,
  } = useForm({
    initialValues: { communityId: initialCommunityId, title: '', body: '' },
    validate,
    onSubmit: ({ communityId, title, body }) => createPost.mutateAsync({
      communityId, title, body,
    }),
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
      <FormError message={formError} />
      <CommunitySelect
        value={values.communityId}
        onChange={handleChange}
        error={errors.communityId}
      />
      <TextField
        label="Title"
        name="title"
        hint={`Up to ${TITLE_MAX} characters`}
        value={values.title}
        onChange={handleChange}
        error={errors.title}
      />
      <TextArea
        label="Body (optional)"
        name="body"
        rows={8}
        maxLength={BODY_MAX}
        value={values.body}
        onChange={handleChange}
        error={errors.body}
      />
      <SubmitButton isSubmitting={isSubmitting}>Post</SubmitButton>
    </form>
  );
}
