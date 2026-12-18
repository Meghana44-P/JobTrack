# JobTrack – Job Application Tracker (MERN)

A full-stack app for tracking job applications: add roles, move them through Applied → Interview → Offer / Rejected, search, filter and see live counts.

## Features
- Create, view, edit, delete applications (company, role, status, location, link, notes, date)
- Change status inline; click a summary tile to filter by status
- Debounced search by company or role
- Server-side validation (required fields, length limits, URL format, status enum) with clear error messages in the UI
- Centralised API error handling (400 validation / bad id / bad JSON, 404, 500)
- Responsive layout, loading and empty states

## Tech stack
MongoDB + Mongoose · Express.js · React 18 (Vite) · Node.js · Jest + Supertest + mongodb-memory-server

## Architecture
```
client/  React UI (App.jsx, api.js fetch wrapper). Vite proxies /api to the server.
server/
  src/app.js              Express app, middleware, error handler
  src/index.js            DB connection + server start
  src/models/Application  Mongoose schema and validation
  src/routes/applications REST routes
  tests/api.test.js       API + database tests
```

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/applications?status=&q= | List (filter/search) |
| GET | /api/applications/stats | Counts per status |
| POST | /api/applications | Create |
| PUT | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup
Requires Node 18+ and a MongoDB instance (local or Atlas).
```bash
git clone <your-repo-url> && cd jobtrack
cd server && cp .env.example .env   # set MONGO_URI
npm install
cd ../client && npm install
```

## Run
```bash
# terminal 1
cd server && npm run dev      # http://localhost:5000
# terminal 2
cd client && npm run dev      # http://localhost:5173
```

## Testing
```bash
cd server && npm test
```
Covers create/defaults, validation failures, filter + search (including regex-special input), update, invalid/unknown ids, delete and stats. The first run downloads a MongoDB binary for the in-memory test database.
Manual checks to do in the browser: add, edit, status change, delete, search, filter, empty form validation, stopping the API to see the error banner.

**Test results:** _<paste your own `npm test` output here after running it>_

## Known limitations
- No user accounts; all data is shared in one collection.
- No pagination (fine for a personal tracker).
- No frontend automated tests; UI was checked manually.

## Screenshots
_<add screenshots / demo link: dashboard, add form, filtered list, mobile view>_

## AI development experience (Code0)
> Fill this in truthfully from your own Code0 sessions. List 3–5 real tasks. For each:
> **Task** · **What I asked Code0** · **How it helped** · **What I verified myself** · **Outcome**

1. _<e.g. Mongoose schema and validation rules>_
2. _<e.g. Express route error handling>_
3. _<e.g. Debugging a bug you actually hit>_
4. _<optional>_
5. _<optional>_
