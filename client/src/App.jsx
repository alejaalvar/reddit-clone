/**
 * @file Creates and exports App, the route table for the whole client
 * @module client/src/App.jsx
 * @author Alejandro Alvarado <alejalva@pdx.edu>
 */

import { Routes, Route } from 'react-router';
import AppLayout from './components/AppLayout.jsx';
import GuestOnly from './components/GuestOnly.jsx';
import RequireAuth from './components/RequireAuth.jsx';
import CommunityPage from './pages/CommunityPage.jsx';
import CreateCommunityPage from './pages/CreateCommunityPage.jsx';
import CreatePostPage from './pages/CreatePostPage.jsx';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import PostPage from './pages/PostPage.jsx';

/**
 * Every route sits inside AppLayout, so every page gets the NavBar.
 * GuestOnly wraps the pages a logged-in user has no reason to see;
 * RequireAuth wraps the ones a guest can't use.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/r/:name" element={<CommunityPage />} />
        <Route path="/r/:name/comments/:postId" element={<PostPage />} />
        <Route element={<GuestOnly />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<SignupPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
        <Route element={<RequireAuth />}>
          <Route path="/submit" element={<CreatePostPage />} />
          <Route path="/r/:name/submit" element={<CreatePostPage />} />
          <Route path="/communities/new" element={<CreateCommunityPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
