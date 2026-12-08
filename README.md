# Reddit Clone

A full-stack Reddit-style forum built with the MERN stack (MongoDB, Express, React, Node.js). People can sign up, create communities, post to them and browse a home feed sorted by New or Top.

**Live site:** https://jade-raindrop-41d503.netlify.app/

Built by Alejandro Alvarado, Max Fylan and Rachel Lee for CS-465P/565P (Full Stack Web Development) at Portland State University.

## Contents

- [Features](#features)
- [Planned features](#planned-features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Running it locally](#running-it-locally)
- [Scripts](#scripts)
- [API](#api)
- [Deployment](#deployment)

## Features

- **Accounts:** sign up, log in and log out. A login survives a page reload.
- **Protected pages:** guests who open a page that needs an account are sent to log in, then returned to the page they asked for. Logged-in users skip the login and sign-up pages.
- **Home feed:** posts from every community, sorted by **New** or **Top**. The sort is kept in the URL, so a reload or a shared link keeps it.
- **Community pages:** each community lives at `/r/<name>` with its own header and feed.
- **Communities sidebar:** every community listed beside the feed on wide screens, with a link to create one.
- **Create a community:** pick a name (3 to 21 lowercase letters, numbers or underscores) and an optional description.
- **Create a post:** from the nav bar (choose any community) or from inside a community, which picks it for you.
- **Paging:** a **Load more** button fetches the next page of posts or communities.
- **Friendly states:** loading spinners, error messages with a retry button, empty-feed messages and a Not found page for unknown URLs.
- **Post cards:** each post shows its score, author, community, how long ago it was posted and its comment count.

## Planned features

These are Rachel's part of the project and are not on `main` yet. The data model already has room for them (each post carries `score`, `upvotes`, `downvotes` and `commentCount` counters).

- **Post page:** `/r/<name>/comments/<postId>`, showing the full post body and its comments, oldest first. Until it lands, post titles and comment counts in the feed link to the Not found page.
- **Comments:** logged-in users can comment on a post. Comments are single-level (no nesting).
- **Voting:** upvote or downvote a post, or take the vote back, with arrows on the feed and the post page. Each user gets one vote per post, and the feed shows how you voted.
- **API routes:** `GET /api/posts/:id`, `POST /api/posts/:id/vote` and `POST /api/posts/:id/comments`.

## Tech stack

### Frontend (`client/`)

- [React 19](https://react.dev/) for the UI
- [Vite](https://vite.dev/) for the dev server and production build
- [React Router](https://reactrouter.com/) for page routing
- [TanStack Query](https://tanstack.com/query/latest) for fetching, caching and paging server data
- [Axios](https://axios-http.com/docs/intro) for HTTP requests, with interceptors that attach the login token
- [Tailwind CSS 4](https://tailwindcss.com/docs) for styling
- [daisyUI 5](https://daisyui.com/) for ready-made Tailwind components

### Backend (`backend/`)

- [Node.js 24](https://nodejs.org/docs/latest-v24.x/api/) as the runtime
- [Express 5](https://expressjs.com/) for the REST API
- [MongoDB Atlas](https://www.mongodb.com/docs/atlas/) as the database
- [Mongoose](https://mongoosejs.com/docs/) for schemas and queries
- [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken) for login tokens (JWT)
- [bcrypt](https://github.com/kelektiv/node.bcrypt.js) for password hashing
- [cors](https://expressjs.com/en/resources/middleware/cors.html) and [dotenv](https://github.com/motdotla/dotenv) for configuration

### Testing and code quality

- [Jest](https://jestjs.io/), [Supertest](https://github.com/ladjs/supertest) and [mongodb-memory-server](https://github.com/typegoose/mongodb-memory-server) for black-box API tests that never touch Atlas
- [Vitest](https://vitest.dev/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) for client tests
- [ESLint](https://eslint.org/) with the [Airbnb JavaScript style guide](https://github.com/airbnb/javascript)
- [Husky](https://typicode.github.io/husky/) and [lint-staged](https://github.com/lint-staged/lint-staged) for a pre-commit lint check
- [GitHub Actions](https://docs.github.com/en/actions) to lint, test and build every pull request

### Hosting

- [Netlify](https://docs.netlify.com/) serves the client
- [Railway](https://docs.railway.com/) runs the API
- [MongoDB Atlas](https://www.mongodb.com/docs/atlas/) hosts the database

## Project structure

```
reddit-clone/
├── netlify.toml              Netlify build settings, /api proxy to Railway, SPA fallback
├── .github/workflows/
│   ├── backend.yml           CI: lint and test backend/
│   └── client.yml            CI: lint, test and build client/
├── backend/
│   ├── .env.example          Template for backend/.env
│   ├── .husky/pre-commit     Lints staged files in backend/ and client/
│   ├── src/
│   │   ├── server.js         Entry point: checks env, connects to MongoDB, starts listening
│   │   ├── app.js            Express app: middleware, routes, error handler
│   │   ├── config/env.js     Loads .env and stops at startup if a variable is missing
│   │   ├── routes/           Maps each path to its middleware and controller
│   │   ├── controllers/      Reads requests and shapes responses (auth, community, post)
│   │   ├── services/         Feed logic (sorting and paging)
│   │   ├── models/           Mongoose models: User, Community, Post
│   │   ├── middleware/       requireAuth and the shared error handler
│   │   └── utils/            HttpError
│   └── tests/                API tests, plus a script that checks the database connection
└── client/
    ├── vite.config.js        Vite, Tailwind and Vitest config; dev proxy from /api to port 3000
    └── src/
        ├── main.jsx          Mounts the app with the router, query client and auth provider
        ├── App.jsx           Route table
        ├── api/              Axios instance and one module per resource (auth, communities, posts)
        ├── hooks/            useAuth, useFeed, useCommunities, useCreatePost and others
        ├── pages/            Home, Community, Login, Signup, Create post, Create community, Not found
        ├── components/       NavBar, Sidebar, PostCard, forms, spinners and other shared pieces
        ├── utils/            URL path helpers
        └── test/             Test setup and render helpers
```

Tests sit next to the code they cover (`*.test.jsx`) in the client, and in `backend/tests/` for the API.

## Running it locally

### Prerequisites

- [Node.js 24](https://nodejs.org/) (the version CI and Railway use)
- A MongoDB database: a free [Atlas](https://www.mongodb.com/docs/atlas/getting-started/) cluster, or [MongoDB Community](https://www.mongodb.com/docs/manual/installation/) running on your machine

### 1. Clone the repo

```bash
git clone https://github.com/alejaalvar/reddit-clone.git
cd reddit-clone
```

### 2. Set up the backend

```bash
cd backend
npm install
cp .env.example .env
```

Open `backend/.env` and fill it in:

```bash
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster-host>/   # or mongodb://localhost:27017
DB_NAME=reddit-dev
JWT_SECRET=<long random string>

# Optional; these are the defaults
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
PORT=3000
```

To make a random `JWT_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Never commit `.env`; it's already in `.gitignore`.

Check the database connection, then start the API:

```bash
npm run test:db-connection   # prints the database name and its collections
npm run dev                  # API on http://localhost:3000, restarts on changes
```

### 3. Set up the client

In a second terminal:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. Vite forwards every `/api` request to the backend on port 3000, so no extra setup is needed.

### 4. Run the tests and linter

```bash
cd backend && npm test && npm run lint
cd ../client && npm test && npm run lint
```

The backend tests start their own in-memory MongoDB, so they don't need `.env` or Atlas. Running `npm install` in `backend/` also installs a pre-commit hook that lints your staged files and blocks the commit until errors are fixed.

## Scripts

| Folder | Command | What it does |
| --- | --- | --- |
| `backend/` | `npm run dev` | Starts the API with nodemon |
| `backend/` | `npm start` | Starts the API with Node (production) |
| `backend/` | `npm test` | Runs the Jest API tests |
| `backend/` | `npm run test:db-connection` | Checks that `.env` can reach the database |
| `backend/` | `npm run lint` / `lint:fix` | Lints, or lints and fixes |
| `client/` | `npm run dev` | Starts the Vite dev server |
| `client/` | `npm run build` | Builds the production bundle into `client/dist` |
| `client/` | `npm run preview` | Serves the production build locally |
| `client/` | `npm test` | Runs the Vitest tests (watch mode; add `-- --run` for a single run) |
| `client/` | `npm run lint` / `lint:fix` | Lints, or lints and fixes |

## API

All routes sit under `/api` and send and receive JSON. Routes marked **Login** need the header `Authorization: Bearer <token>`.

| Method | Path | Auth | What it does |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | | Creates an account; returns `{ token, user }` |
| POST | `/api/auth/login` | | Logs in; returns `{ token, user }` |
| GET | `/api/auth/me` | Login | Returns the logged-in user |
| GET | `/api/communities` | | Lists communities by name (`?page=&limit=`) |
| POST | `/api/communities` | Login | Creates a community |
| GET | `/api/communities/:name` | | Returns one community |
| GET | `/api/posts` | | Feed (`?community=&sort=new\|top&page=&limit=`) |
| POST | `/api/posts` | Login | Creates a post |

Errors come back as `{ error: { code, message, fields? } }`, with codes `VALIDATION_ERROR` (400), `UNAUTHORIZED` (401), `NOT_FOUND` (404), `DUPLICATE` (409) and `SERVER_ERROR` (500).

## Deployment

Both halves deploy from `main` automatically.

- **Client on Netlify:** `netlify.toml` builds `client/` with Node 24 and publishes `client/dist`. It forwards `/api/*` to the Railway API and sends every other path to `index.html`, so React Router handles `/r/<name>` and other pages after a refresh.
- **API on Railway:** the service runs from `backend/` with `npm start`. Its environment variables are the ones listed in `backend/.env.example`.
- **Database on MongoDB Atlas:** production uses its own database, separate from development.
