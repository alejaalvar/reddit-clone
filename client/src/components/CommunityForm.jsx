/**
 * @file Creates and exports CommunityForm, the form that creates a community
 * @module client/src/components/CommunityForm.jsx
 * @author Max Fylan
 */

import useCreateCommunity from '../hooks/useCreateCommunity.js';
import useForm from '../hooks/useForm.js';
import FormError from './FormError.jsx';
import SubmitButton from './SubmitButton.jsx';
import TextArea from './TextArea.jsx';
import TextField from './TextField.jsx';

// The same rules as models/Community.js (checked here first for friendly messages)
const NAME_PATTERN = /^[a-z0-9_]+$/i; // i: the server lowercases names
const NAME_MIN = 3;
const NAME_MAX = 21;
const DESCRIPTION_MAX = 500;

function validate({ name, description }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Name is required';
  else if (name.trim().length < NAME_MIN || name.trim().length > NAME_MAX) {
    errors.name = `Name must be ${NAME_MIN} to ${NAME_MAX} characters`;
  } else if (!NAME_PATTERN.test(name.trim())) errors.name = 'Name can only use letters, numbers and _';
  if (description.length > DESCRIPTION_MAX) {
    errors.description = `Description must be ${DESCRIPTION_MAX} characters or fewer`;
  }
  return errors;
}

/**
 * A name and an optional description, sent with useCreateCommunity, which
 * opens the new community on success. A taken name comes back from the API
 * as a 409, which useForm shows under the field and in the banner.
 */
export default function CommunityForm() {
  const createCommunity = useCreateCommunity();
  const {
    values, errors, formError, isSubmitting, handleChange, handleSubmit,
  } = useForm({
    initialValues: { name: '', description: '' },
    validate,
    onSubmit: ({ name, description }) => createCommunity.mutateAsync({
      name: name.trim(), description,
    }),
  });

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
      <FormError message={formError} />
      <TextField
        label="Name"
        name="name"
        hint={`${NAME_MIN} to ${NAME_MAX} characters: letters, numbers and _ (shown as r/name)`}
        value={values.name}
        onChange={handleChange}
        error={errors.name}
      />
      <TextArea
        label="Description (optional)"
        name="description"
        rows={4}
        maxLength={DESCRIPTION_MAX}
        value={values.description}
        onChange={handleChange}
        error={errors.description}
      />
      <SubmitButton isSubmitting={isSubmitting}>Create community</SubmitButton>
    </form>
  );
}
