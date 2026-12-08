/**
 * @file Tests the CreateCommunityPage and its CommunityForm
 * @module client/src/pages/CreateCommunityPage.test.jsx
 * @author Max Fylan
 */

import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Routes, Route } from 'react-router';
import renderWithProviders from '../test/renderWithProviders.jsx';
import CreateCommunityPage from './CreateCommunityPage.jsx';
import * as communitiesApi from '../api/communities.js';

vi.mock('../api/communities.js');

const webdev = {
  _id: 'c1', name: 'webdev', description: 'Web stuff', creator: { _id: 'u1', username: 'alice' },
};

function renderPage() {
  return renderWithProviders(
    <Routes>
      <Route path="/communities/new" element={<CreateCommunityPage />} />
      <Route path="/r/:name" element={<h1>The community page</h1>} />
    </Routes>,
    { route: '/communities/new' },
  );
}

async function fillAndSubmit(name, description = '') {
  if (name) await userEvent.type(screen.getByLabelText('Name'), name);
  if (description) await userEvent.type(screen.getByLabelText('Description (optional)'), description);
  await userEvent.click(screen.getByRole('button', { name: 'Create community' }));
}

describe('CreateCommunityPage', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('creates the community and opens it', async () => {
    communitiesApi.createCommunity.mockResolvedValue({ community: webdev });
    renderPage();

    await fillAndSubmit('webdev', 'Web stuff');

    expect(await screen.findByRole('heading', { name: 'The community page' })).toBeInTheDocument();
    expect(communitiesApi.createCommunity.mock.calls[0][0])
      .toEqual({ name: 'webdev', description: 'Web stuff' });
  });

  it.each([
    ['', 'Name is required'],
    ['ab', 'Name must be 3 to 21 characters'],
    ['a'.repeat(22), 'Name must be 3 to 21 characters'],
    ['web dev', 'Name can only use letters, numbers and _'],
    ['web-dev', 'Name can only use letters, numbers and _'],
  ])('rejects the name "%s" with "%s" before contacting the server', async (name, message) => {
    renderPage();

    await fillAndSubmit(name);

    expect(screen.getByLabelText('Name')).toHaveAccessibleDescription(message);
    expect(communitiesApi.createCommunity).not.toHaveBeenCalled();
  });

  it('shows a taken name next to the field and in the banner', async () => {
    communitiesApi.createCommunity.mockRejectedValue(Object.assign(new Error('Request failed'), {
      response: {
        status: 409,
        data: { error: { code: 'DUPLICATE', message: 'That name is already taken', fields: { name: 'already taken' } } },
      },
    }));
    renderPage();

    await fillAndSubmit('webdev');

    expect(await screen.findByRole('alert')).toHaveTextContent('That name is already taken');
    expect(screen.getByLabelText('Name')).toHaveAccessibleDescription('already taken');
  });
});
