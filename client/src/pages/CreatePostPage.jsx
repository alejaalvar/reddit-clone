/**
 * @file Creates and exports CreatePostPage, the page with the post form
 * @module client/src/pages/CreatePostPage.jsx
 * @author Max Fylan
 */

import { Link, useParams } from 'react-router';
import EmptyState from '../components/EmptyState.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import FormCard from '../components/FormCard.jsx';
import PostForm from '../components/PostForm.jsx';
import Spinner from '../components/Spinner.jsx';
import useCommunity from '../hooks/useCommunity.js';

/**
 * Serves /submit (pick any community) and /r/:name/submit (that
 * community preselected). The form needs the community's _id, not its
 * name, so on the second route the page loads the community first.
 */
export default function CreatePostPage() {
  const { name } = useParams();
  const community = useCommunity(name?.toLowerCase());

  if (name && community.isLoading) return <Spinner />;
  if (name && community.error?.response?.status === 404) {
    return (
      <EmptyState title={`There is no community called r/${name}`}>
        <Link to="/" className="link">Back to the home feed</Link>
      </EmptyState>
    );
  }
  if (name && community.error) {
    return <ErrorMessage message="Couldn't load this community." onRetry={community.refetch} />;
  }

  return (
    <FormCard title="Create a post">
      <PostForm initialCommunityId={community.data?._id ?? ''} />
    </FormCard>
  );
}
