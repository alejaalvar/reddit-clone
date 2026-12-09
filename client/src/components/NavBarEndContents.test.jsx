/**
 * @file Tests the NavBarEndContents component in its inline and menu modes
 * @module client/src/components/NavBarEndContents.test.jsx
 * @author Alejandro Alvarado <alejalva@pdx.edu>
 */

import {
  describe, it, expect, vi, beforeEach, afterEach,
} from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import renderWithProviders from '../test/renderWithProviders.jsx';
import NavBarEndContents from './NavBarEndContents.jsx';
import * as authApi from '../api/auth.js';

vi.mock('../api/auth.js');

const max = {
  _id: '6741f2c9a8b3e1d2f4c5a6b7', username: 'max', email: 'max@example.com', createdAt: '2026-11-20T10:00:00.000Z',
};

// A saved token that /auth/me accepts: the person is logged in on load
function logInAsMax() {
  localStorage.setItem('token', 'saved.jwt.token');
  authApi.getMe.mockResolvedValue({ user: max });
}

// Wrapped the way NavBar wraps it: menu rows are li elements, so they go in a ul
function renderInline() {
  return renderWithProviders(<div><NavBarEndContents /></div>);
}

function renderMenu() {
  return renderWithProviders(<ul><NavBarEndContents asMenu /></ul>);
}

const modes = [['inline', renderInline], ['menu', renderMenu]];

// Matches btn and any btn-* class, such as btn-ghost or btn-sm
const BTN_CLASS = /(^|\s)btn(-|\s|$)/;

describe('NavBarEndContents', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it.each(modes)('renders nothing in %s mode while a saved token is still being checked', (_, render) => {
    localStorage.setItem('token', 'saved.jwt.token');
    authApi.getMe.mockReturnValue(new Promise(() => {})); // never answers

    render();

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  describe('inline (the default)', () => {
    it('gives a guest Log in and Sign up buttons, with no list items', () => {
      renderInline();

      expect(screen.getByRole('link', { name: 'Log in' })).toHaveClass('btn', 'btn-ghost', 'btn-sm');
      expect(screen.getByRole('link', { name: 'Sign up' })).toHaveClass('btn', 'btn-primary', 'btn-sm');
      expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
    });

    it('gives a logged-in user Create post and Log out buttons beside their name', async () => {
      logInAsMax();
      renderInline();

      expect(await screen.findByText('u/max')).toHaveClass('font-medium');
      expect(screen.getByText('u/max')).not.toHaveClass('menu-title');
      expect(screen.getByRole('link', { name: 'Create post' })).toHaveClass('btn', 'btn-primary', 'btn-sm');
      expect(screen.getByRole('button', { name: 'Log out' })).toHaveClass('btn', 'btn-ghost', 'btn-sm');
      expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
    });
  });

  describe('asMenu', () => {
    it('gives a guest Log in and Sign up as plain menu rows', () => {
      renderMenu();

      expect(screen.getAllByRole('listitem')).toHaveLength(2);
      ['Log in', 'Sign up'].forEach((name) => {
        const link = screen.getByRole('link', { name });
        expect(link.parentElement.tagName).toBe('LI');
        expect(link.className).not.toMatch(BTN_CLASS);
      });
    });

    it('gives a logged-in user a name title, then Create post and Log out as plain menu rows', async () => {
      logInAsMax();
      renderMenu();

      const title = await screen.findByText('u/max');
      const rows = screen.getAllByRole('listitem');
      expect(rows).toHaveLength(3);
      expect(rows[0]).toBe(title);
      expect(title).toHaveClass('menu-title');
      expect(screen.queryByRole('link', { name: 'u/max' })).not.toBeInTheDocument();

      [
        screen.getByRole('link', { name: 'Create post' }),
        screen.getByRole('button', { name: 'Log out' }),
      ].forEach((item) => {
        expect(item.parentElement.tagName).toBe('LI');
        expect(item.className).not.toMatch(BTN_CLASS);
      });
    });
  });

  // NavBar's daisyUI dropdown stays open while something inside it has
  // focus, so every item blurs itself when clicked
  describe('closing the dropdown', () => {
    let blur;

    beforeEach(() => {
      blur = vi.spyOn(HTMLElement.prototype, 'blur');
    });

    afterEach(() => {
      blur.mockRestore();
    });

    describe.each(modes)('in %s mode', (_, render) => {
      it.each(['Log in', 'Sign up'])('blurs the %s link when it is clicked', async (name) => {
        render();
        const link = screen.getByRole('link', { name });

        await userEvent.click(link);

        expect(blur.mock.contexts).toContain(link);
      });

      it('blurs the Create post link when it is clicked', async () => {
        logInAsMax();
        render();
        const link = await screen.findByRole('link', { name: 'Create post' });

        await userEvent.click(link);

        expect(blur.mock.contexts).toContain(link);
      });

      it('blurs Log out when it is clicked, and still logs out', async () => {
        logInAsMax();
        render();
        const button = await screen.findByRole('button', { name: 'Log out' });

        await userEvent.click(button);

        expect(blur.mock.contexts).toContain(button);
        expect(screen.getByRole('link', { name: 'Log in' })).toBeInTheDocument();
        expect(localStorage.getItem('token')).toBeNull();
      });
    });
  });
});
