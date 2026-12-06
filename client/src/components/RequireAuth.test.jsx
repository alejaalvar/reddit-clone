/**
 * @file Tests the RequireAuth component
 * @module client/src/components/RequireAuth.test.jsx
 * @author Max Fylan
 */

import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { screen } from '@testing-library/react';
import { Routes, Route, useLocation } from 'react-router';
import renderWithProviders from '../test/renderWithProviders.jsx';
import RequireAuth from './RequireAuth.jsx';
import * as authApi from '../api/auth.js';

vi.mock('../api/auth.js');

const max = {
  _id: '6741f2c9a8b3e1d2f4c5a6b7', username: 'max', email: 'max@example.com', createdAt: '2026-11-20T10:00:00.000Z',
};

// Shows where RequireAuth sent the person, and what it remembered for after login
function LoginStandIn() {
  const { state } = useLocation();
  return <p>{`login page, from ${state?.from?.pathname}`}</p>;
}

function renderRoutes(route) {
  return renderWithProviders(
    <Routes>
      <Route element={<RequireAuth />}>
        <Route path="/submit" element={<p>the form</p>} />
      </Route>
      <Route path="/login" element={<LoginStandIn />} />
    </Routes>,
    { route },
  );
}

describe('RequireAuth', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('sends a guest to /login and remembers the page they asked for', async () => {
    renderRoutes('/submit');

    expect(await screen.findByText('login page, from /submit')).toBeInTheDocument();
    expect(screen.queryByText('the form')).not.toBeInTheDocument();
  });

  it('shows the page to a logged-in user', async () => {
    localStorage.setItem('token', 'saved.jwt.token');
    authApi.getMe.mockResolvedValue({ user: max });

    renderRoutes('/submit');

    expect(await screen.findByText('the form')).toBeInTheDocument();
  });

  it("shows nothing while a saved token is still being checked, so a reload doesn't bounce to /login", () => {
    localStorage.setItem('token', 'saved.jwt.token');
    authApi.getMe.mockReturnValue(new Promise(() => {})); // never answers

    renderRoutes('/submit');

    expect(screen.queryByText('the form')).not.toBeInTheDocument();
    expect(screen.queryByText(/login page/)).not.toBeInTheDocument();
  });
});
