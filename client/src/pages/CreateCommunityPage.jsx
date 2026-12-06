/**
 * @file Creates and exports CreateCommunityPage, the page with the community form
 * @module client/src/pages/CreateCommunityPage.jsx
 * @author Max Fylan
 */

import CommunityForm from '../components/CommunityForm.jsx';
import FormCard from '../components/FormCard.jsx';

export default function CreateCommunityPage() {
  return (
    <FormCard title="Create a community">
      <CommunityForm />
    </FormCard>
  );
}
