/**
 * @file Tests the app's routes: guest-only pages and the nav bar
 * @module client/src/App.test.jsx
 * @author Alejandro Alvarado <alejalva@pdx.edu>
 */

import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import renderWithProviders from './test/renderWithProviders.jsx';
import App from './App.jsx';
import * as authApi from './api/auth.js';
import * as postsApi from './api/posts.js';
import * as communitiesApi from './api/communities.js';

vi.mock('./api/auth.js');
// The home page and the sidebar load data, so these are mocked too
vi.mock('./api/posts.js');
vi.mock('./api/communities.js');

const max = {
  _id: '6741f2c9a8b3e1d2f4c5a6b7', username: 'max', email: 'max@example.com', createdAt: '2026-11-20T10:00:00.000Z',
};

// A saved token that /auth/me accepts: the person is logged in on load
function logInAsMax() {
  localStorage.setItem('token', 'saved.jwt.token');
  authApi.getMe.mockResolvedValue({ user: max });
}

describe('App routes', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    postsApi.getPosts.mockResolvedValue({ posts: [], page: 1, hasMore: false });
    communitiesApi.getCommunities.mockResolvedValue({ communities: [], page: 1, hasMore: false });
  });

  describe('guest-only pages', () => {
    it.each(['/login', '/register'])('send a logged-in user from %s to the home page', async (route) => {
      logInAsMax();

      renderWithProviders(<App />, { route });

      expect(await screen.findByRole('heading', { name: 'Home' })).toBeInTheDocument();
    });

    it('show the page to a guest', async () => {
      renderWithProviders(<App />, { route: '/login' });

      expect(await screen.findByRole('heading', { name: /log ?in/i })).toBeInTheDocument();
    });

    it("show nothing while a saved token is still being checked, so the form doesn't flash", () => {
      localStorage.setItem('token', 'saved.jwt.token');
      authApi.getMe.mockReturnValue(new Promise(() => {})); // never answers

      renderWithProviders(<App />, { route: '/login' });

      expect(screen.queryByRole('heading')).not.toBeInTheDocument();
    });
  });

  describe('nav bar', () => {
    const nav = () => within(screen.getByRole('navigation'));
    // The nav renders the account links twice and CSS shows one of them:
    // an inline row on md screens and up, and a dropdown menu below that.
    // jsdom applies no CSS, so both are present; these pick one.
    const inlineRow = () => within(nav().getByRole('group', { name: 'Account' }));
    const dropdownMenu = () => within(nav().getByRole('list', { name: 'Account menu' }));
    const layouts = [['inline row', inlineRow], ['dropdown menu', dropdownMenu]];

    it.each(layouts)('offers a guest links to log in and sign up in the %s', async (_, layout) => {
      renderWithProviders(<App />, { route: '/' });

      expect(layout().getByRole('link', { name: 'Log in' })).toHaveAttribute('href', '/login');
      expect(layout().getByRole('link', { name: 'Sign up' })).toHaveAttribute('href', '/register');
    });

    it.each(layouts)('shows a logged-in user their name and a log out button instead in the %s', async (_, layout) => {
      logInAsMax();
      renderWithProviders(<App />, { route: '/' });

      expect(await layout().findByText('u/max')).toBeInTheDocument();
      expect(layout().getByRole('button', { name: 'Log out' })).toBeInTheDocument();
      expect(layout().getByRole('link', { name: 'Create post' })).toHaveAttribute('href', '/submit');
      expect(layout().queryByRole('link', { name: 'Log in' })).not.toBeInTheDocument();
      expect(layout().queryByRole('link', { name: 'Sign up' })).not.toBeInTheDocument();
    });

    it('shows the username in the dropdown menu as a title, not a link', async () => {
      logInAsMax();
      renderWithProviders(<App />, { route: '/' });

      expect(await dropdownMenu().findByText('u/max')).toHaveClass('menu-title');
      expect(dropdownMenu().queryByRole('link', { name: 'u/max' })).not.toBeInTheDocument();
    });

    it.each(layouts)('logs out from the %s: the guest links come back and the saved token is gone', async (_, layout) => {
      logInAsMax();
      renderWithProviders(<App />, { route: '/' });

      await userEvent.click(await layout().findByRole('button', { name: 'Log out' }));

      expect(inlineRow().getByRole('link', { name: 'Log in' })).toBeInTheDocument();
      expect(dropdownMenu().getByRole('link', { name: 'Log in' })).toBeInTheDocument();
      expect(nav().queryByText('u/max')).not.toBeInTheDocument();
      expect(localStorage.getItem('token')).toBeNull();
    });

    it('shows neither until a saved token has been checked, so "Log in" doesn\'t flash', () => {
      localStorage.setItem('token', 'saved.jwt.token');
      authApi.getMe.mockReturnValue(new Promise(() => {})); // never answers

      renderWithProviders(<App />, { route: '/' });

      expect(nav().queryByRole('link', { name: 'Log in' })).not.toBeInTheDocument();
      expect(nav().queryByRole('button', { name: 'Log out' })).not.toBeInTheDocument();
    });

    it('has a logo that links to the home page', () => {
      renderWithProviders(<App />, { route: '/register' });

      expect(nav().getByRole('link', { name: 'Reddit Clone' })).toHaveAttribute('href', '/');
    });
  });
});
