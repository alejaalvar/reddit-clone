/**
 * @file Creates and exports CommunityHeader, the heading of a community page
 * @module client/src/components/CommunityHeader.jsx
 * @author Max Fylan
 */

/** community is the spec's Community shape: name, description, creator { username }. */
export default function CommunityHeader({ community }) {
  return (
    <header className="mb-4">
      <h1 className="text-2xl font-bold">{`r/${community.name}`}</h1>
      {community.description && <p className="mt-1">{community.description}</p>}
      {community.creator && (
        <p className="mt-1 text-sm text-base-content/70">
          {`Created by u/${community.creator.username}`}
        </p>
      )}
    </header>
  );
}
