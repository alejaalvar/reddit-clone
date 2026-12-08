/**
 * @file Creates and exports CommunitySelect, the dropdown that picks a community
 * @module client/src/components/CommunitySelect.jsx
 * @author Max Fylan
 */

import { useEffect, useId } from 'react';
import useCommunities from '../hooks/useCommunities.js';

/**
 * Lists every community; the value is the community's _id, which is
 * what POST /api/posts takes. error is useForm's errors[name].
 *
 * The API returns at most 100 communities a page, so this keeps asking
 * for the next page until it has them all.
 */
export default function CommunitySelect({
  label = 'Community', name = 'communityId', value, onChange, error,
}) {
  const id = useId();
  const noteId = `${id}-note`;
  const {
    communities, isLoading, error: loadError, hasNextPage, fetchNextPage, isFetchingNextPage,
  } = useCommunities();

  useEffect(() => {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const note = error || (loadError && "Couldn't load communities. Reload the page to try again.");

  return (
    <fieldset className="fieldset">
      <label htmlFor={id} className="fieldset-legend">{label}</label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        disabled={isLoading}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? noteId : undefined}
        className={`select w-full ${error ? 'select-error' : ''}`}
      >
        <option value="">{isLoading ? 'Loading communities...' : 'Choose a community'}</option>
        {communities.map((community) => (
          <option key={community._id} value={community._id}>{`r/${community.name}`}</option>
        ))}
      </select>
      {note && <p id={noteId} className="label text-error">{note}</p>}
    </fieldset>
  );
}
