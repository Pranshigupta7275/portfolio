# PROJECT_CONTEXT.md

Central reference for this project. Update it at the end of every step.

## 1. Purpose
Personal portfolio website. Public pages present projects, skills, experience, about, and a contact form. An admin area manages the content.

## 2. Technology stack
- Backend: Node.js, Express 5, MongoDB with Mongoose, JWT (access + refresh), bcrypt, Yup, Helmet, CORS
- Frontend (not started): React 18, TypeScript, Vite, Redux Toolkit, RTK Query, Tailwind CSS (custom wave palette), Framer Motion, React Router, React Hook Form, Yup, React Toastify
- Email (planned): Resend, for contact notifications

## 3. Folder structure
portfolio/
├── docs/ # PROJECT_CONTEXT.md, REQUIREMENTS.md, API.md
├── backend/
│ ├── src/
│ │ ├── index.js # entry point
│ │ ├── config/ # database connection
│ │ ├── models/ # Mongoose schemas
│ │ ├── routes/ # URL to controller mapping
│ │ ├── controllers/ # request handlers
│ │ ├── middleware/ # auth, validation, errors
│ │ ├── validators/ # Yup schemas
│ │ └── utils/ # helpers, ApiError
│ ├── .env # secrets, never committed
│ └── .env.example
└── frontend/ # created in the frontend phase

## 4. Architecture decisions
- Monorepo: frontend and backend in one Git repository, communicating only through the HTTP API.
- Backend uses ES modules (`"type": "module"`).
- Access tokens are kept in memory on the client, never in localStorage.
- Refresh tokens are httpOnly cookies scoped to `/api/auth`, rotated on every use, with a hash stored on the user.
- Admin accounts are created by a seed script. There is no public signup.
- Frontend and backend share validation rules, so the same limits are enforced on both sides.

## 5. Database structure (planned)
- users: name, email (unique), password (bcrypt, hidden), refreshTokenHash (hidden)
- projects: title, slug (unique), description, techStack[], repoUrl, liveUrl, imageUrl, featured, order
- profile: single document with About content
- skills: name, category, level, order
- experience: role, company, period, description, order
- messages: name, email, message, read

## 6. API conventions
- Success: `{ "success": true, "data": ... }`
- Error: `{ "success": false, "message": "..." }`
- Status codes: 200 OK, 201 created, 401 not signed in, 404 not found, 409 duplicate, 422 validation failed, 429 rate limited
- Public routes are under `/api/...`. Admin write routes require `Authorization: Bearer <token>`.

## 7. Coding standards
- One responsibility per file: routes define paths, controllers hold logic, models define data.
- Use `async` route handlers and let errors flow to the central error handler.
- Never return password hashes or stack traces in responses.
- Keep secrets in `.env`. Commit only `.env.example`.
- Name files in lowercase with dots for role (e.g. `project.routes.js`).

## 8. Authentication and authorization
- Login issues a 15-minute access token and a 7-day refresh cookie.
- Protected routes check the access token with `requireAuth` middleware.
- Only users with role `admin` may write content.
- Login errors use one generic message for unknown email and wrong password.

## 9. Current progress

### Backend: features complete
- [x] Project structure, Git repo, personal GitHub remote
- [x] Express server, Helmet, CORS (origin from CLIENT_URL), JSON limit
- [x] GET /api/health, GET /api/ping, 404 handler
- [x] MongoDB Atlas connection, typed env validation at startup
- [x] Auth: login, refresh with rotation, logout, /me, requireAuth
- [x] Projects API (public read, admin CRUD)
- [x] Profile API (public read, admin PUT upsert)
- [x] Skills API (public read, admin CRUD, unique per name and category)
- [x] Experience API (public read, admin CRUD, endDate not before startDate)
- [x] Contact API (public submit, rate limited, admin list and mark read, optional email)
- [x] Seed script creates admin account from .env
- [x] TypeScript strict throughout; npm run typecheck passes
- [x] Pushed to GitHub (latest: 996432f)

### Backend: remaining
- [ ] Replace placeholder profile text with real details
- [ ] Decide demo content vs. empty launch; seed option if demo
- [ ] Automated integration tests (Phase 3; manual checks only so far)
- [ ] Contact messages: no delete route in API (remove via database)
- [ ] Deployment configuration (production env, hosting, cookie domain)

### Frontend: not started
- [ ] Vite + React + TypeScript setup
- [ ] Tailwind with wave palette
- [ ] Redux Toolkit, RTK Query with 401 refresh flow
- [ ] React Router with the route map
- [ ] Public pages, admin area, auth flow

### Release
- [ ] Lighthouse 90+ on Home and Projects
- [ ] Deployed with HTTPS and working cookies
- [ ] README with live URLs, v1.0.0 tag

## 10. Completed and pending features
Completed: server foundation, health check, 404 handling.
Pending: everything listed in section 9 above.

## 11. Known bugs and limitations
- CORS origin is hardcoded to `http://localhost:5173`. Move it to an environment variable before deployment.
- No database connection yet, so no data persists.
- No automated tests yet.
- Node 24 is installed locally. The project targets Node 20+.