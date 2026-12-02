# Portfolio Website: Technical Requirements

Single source of truth for the build. Work through the phases in order: backend contract first, then the frontend built against it.

---

## 1. Project Overview

**Goal:** A personal portfolio that presents my work and lets me manage its content through a protected admin area.

**Audience:** recruiters and hiring managers, potential clients, and me as the admin.

**Scope (v1):**
- Public site: Home, About, Skills, Experience, Projects (list and detail), Contact
- Admin area: login, manage projects, profile, skills, experience, and read contact messages
- Contact submissions are stored in the database and emailed to me

**Out of scope (v2 candidates):** blog, public signup, multiple admin roles, comments, analytics, internationalization, image uploads.

**Decisions:**
- Images are provided as URLs. No file upload in v1.
- No custom domain yet. Development runs on localhost. Cookie and CORS settings are finalized at deployment.

---

## 2. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend language | TypeScript | Type safety for components and API types |
| UI | React 18 | Component UI |
| State | Redux Toolkit | Auth and UI state |
| Data fetching | RTK Query | API calls, caching, loading and error states |
| Styling | Tailwind CSS | Utility styling with a custom theme |
| Animation | Framer Motion | Transitions, scroll reveals, hover effects |
| Routing | React Router v6 | Client routing and protected routes |
| Forms | React Hook Form | Form state |
| Validation | Yup | Schemas shared in spirit with the API |
| Notifications | React Toastify | Success and error messages |
| Build tool | Vite | Dev server and production build |
| Backend runtime | Node.js 20+ | Server runtime |
| Backend framework | Express 5 | HTTP routing and middleware |
| Database | MongoDB with Mongoose | Document storage and schemas |
| Auth | JWT (access and refresh tokens) | Stateless access with revocable sessions |
| Password hashing | bcrypt | Secure password storage |
| Security headers | Helmet | Secure HTTP headers |
| Email | Resend | Contact notifications |

**Repository layout:** one Git repository with `backend/` and `frontend/` folders, plus `docs/`.

---

## 3. Functional Requirements

### 3.1 Public Website

**FR-P1 Home**
- Shows name, headline, and a short introduction.
- Primary call to action to Projects; secondary to Contact.
- Shows up to 3 featured projects from the API.
- Animated hero on load.

**FR-P2 About**
- Shows bio, photo (image URL), and location from the Profile record.
- Shows a loading state and a fallback message if the profile is missing.

**FR-P3 Skills**
- Lists skills grouped by category, ordered by `order`.
- Each skill shows its name and level.

**FR-P4 Experience**
- Lists roles in reverse-chronological order (by `order`, then start date).
- Each entry shows role, company, period, and description.

**FR-P5 Projects list**
- Lists all projects, sorted by `order` ascending, then newest first.
- Each card shows title, description, tech tags, and live and source links only when those URLs exist.
- Loading, error (with retry), and empty states.

**FR-P6 Project detail**
- Route: `/projects/:slug`.
- Shows the full description, tech stack, images, and links.
- Unknown slug shows a "not found" view with a link back to Projects.

**FR-P7 Contact**
- Form with name, email, and message.
- Client-side validation with inline errors before any request is sent.
- Success: success toast and form reset. Failure: error toast and input preserved.
- Submit button disabled while a request is in flight.
- The server stores the message and sends an email notification to me.

**FR-P8 Navigation**
- Navbar on every page with links to Home, About, Skills, Experience, Projects, and Contact.
- Shows Login when signed out; Admin and Logout when signed in.
- Collapses to a menu on mobile.
- Highlights the active route.

**FR-P9 Not found**
- Unknown routes show a "page not found" view with a link to Home.

### 3.2 Admin Area

**FR-A1 Login**
- Email and password form with client-side validation.
- Success: session stored in memory, redirect to the requested page or `/admin`.
- Failure: server error shown as a toast. Never reveals whether the email exists.
- Signed-in users are redirected away from `/login`.

**FR-A2 Session restore**
- On load, the app calls `/api/auth/refresh` to restore the session before rendering protected content.
- Access tokens are never written to localStorage or sessionStorage.

**FR-A3 Protected routes**
- Everything under `/admin` requires a signed-in user.
- Signed-out users go to `/login` and return to the original page after login.

**FR-A4 Project management**
- List, create, edit (partial update), and delete projects.
- Create and edit form: title, description, tech stack (comma-separated), repo URL, live URL, image URL, featured flag.
- Delete requires confirmation.
- Every action shows a success or error toast.

**FR-A5 Profile management**
- Edit the single About record: name, headline, bio, photo URL, location.

**FR-A6 Skills management**
- Create, edit, delete skills with name, category, level, and order.

**FR-A7 Experience management**
- Create, edit, delete entries with role, company, start date, end date (blank means "present"), description, and order.

**FR-A8 Messages inbox**
- List contact messages, newest first, with unread status.
- Open a message and mark it read.

**FR-A9 Logout**
- Clears the session on the server and client, then redirects to Home.

### 3.3 Backend API

**FR-B1 Auth:** login, refresh with rotation, logout, and current user (`me`).

**FR-B2 Projects:** public list and detail. Create, update, and delete require a valid access token.

**FR-B3 Profile:** public read. Update requires a valid access token.

**FR-B4 Skills and Experience:** public list. Create, update, and delete require a valid access token.

**FR-B5 Contact:** public submit, which stores the message and sends an email. Admin list and mark-read require a valid access token.

**FR-B6 Seeding:** a seed script creates the admin user from environment variables, plus sample projects, a profile, skills, and experience when their collections are empty. There is no endpoint for creating admin accounts.

**FR-B7 Errors:** every error uses `{ success: false, message }`. Validation failures return `422` with a message per invalid field.

**FR-B8 Health:** `GET /api/health` returns `{ success: true, data: { status: "ok" } }`.

---

## 4. Non-Functional Requirements

### 4.1 Performance
- **NFR-1** Homepage first meaningful paint within 2 seconds on broadband (Lighthouse, mobile preset).
- **NFR-2** List endpoints respond in under 300 ms with up to 500 projects.
- **NFR-3** Images lazy-load below the fold and declare width and height to prevent layout shift.
- **NFR-4** The production bundle is split by route, so public pages do not load admin code.
- **NFR-5** RTK Query caches data so navigating between pages does not refetch unnecessarily.

### 4.2 Security
- **NFR-6** Passwords are hashed with bcrypt, cost factor 12 or higher. Password hashes are never returned.
- **NFR-7** Access tokens expire after 15 minutes. Refresh tokens expire after 7 days and rotate on each use.
- **NFR-8** Refresh cookies are `httpOnly`, `secure` in production, `sameSite=strict`, and scoped to `/api/auth`.
- **NFR-9** The server stores a hash of the refresh token, so logout revokes it and reuse of an old token is rejected.
- **NFR-10** Access tokens live in memory only.
- **NFR-11** Auth routes are rate-limited (for example, 50 requests per 15 minutes per IP).
- **NFR-12** Helmet sets HTTP security headers.
- **NFR-13** CORS allows only the configured frontend origin, read from an environment variable.
- **NFR-14** Request bodies are validated against a schema, unknown fields are stripped, and bodies are limited to 100 KB.
- **NFR-15** Login returns one generic message for unknown email and wrong password.
- **NFR-16** Secrets come from environment variables and are never committed.
- **NFR-17** User-supplied URLs (repo, live, image) must be `http` or `https`, which blocks `javascript:` links.
- **NFR-18** No `dangerouslySetInnerHTML` is used with user content. React escapes output by default.
- **NFR-19** Contact form input is validated and length-limited on the server, not only in the browser.

### 4.3 Reliability and Error Handling
- **NFR-20** Every API-driven view has loading, error, and empty states where applicable.
- **NFR-21** A failed refresh logs the user out and redirects to login. It never loops.
- **NFR-22** Production responses never include stack traces.
- **NFR-23** Unhandled errors are logged on the server, and the process stays running after bad requests.
- **NFR-24** If the email send fails, the message is still stored and the user still sees success. The failure is logged for follow-up.

### 4.4 Usability and Accessibility
- **NFR-25** WCAG 2.1 AA contrast: 4.5:1 for body text, 3:1 for large text.
- **NFR-26** All interactive elements are keyboard-operable with a visible focus indicator.
- **NFR-27** Form inputs have labels. Errors are announced with `role="alert"`.
- **NFR-28** Images have meaningful `alt` text, or `alt=""` when decorative.
- **NFR-29** The mobile menu is keyboard operable and sets `aria-expanded`.
- **NFR-30** Animations respect `prefers-reduced-motion`.
- **NFR-31** Touch targets are at least 44 × 44 CSS px on mobile.

### 4.5 Responsiveness and Compatibility
- **NFR-32** Layout works from 320 px to 1920 px, with breakpoints at 640, 768, 1024, and 1280 px.
- **NFR-33** Supports the latest two versions of Chrome, Firefox, Safari, Edge, iOS Safari, and Android Chrome.
- **NFR-34** No horizontal scrolling at any supported width.

### 4.6 Maintainability and Code Quality
- **NFR-35** TypeScript strict mode. No `any` unless a third-party type forces it, and each use is commented.
- **NFR-36** Field limits (lengths, required fields) are defined once in the backend and mirrored in the frontend.
- **NFR-37** Components stay under about 150 lines. Pages compose components.
- **NFR-38** Frontend folders: `app/`, `features/`, `components/`, `pages/`, `hooks/`, `types/`, `validation/`. Backend folders: `config/`, `models/`, `routes/`, `controllers/`, `middleware/`, `validators/`, `utils/`.
- **NFR-39** ESLint and Prettier pass before each commit to the main branch.
- **NFR-40** Both `backend/.env.example` and `frontend/.env.example` document every variable.

### 4.7 Testing
- **NFR-41** Backend integration tests cover success, validation failure, auth failure, and not-found for every endpoint.
- **NFR-42** Frontend tests cover login, protected-route redirect, project creation, and contact validation.
- **NFR-43** Backend auth and project modules have at least 80% test coverage.
- **NFR-44** A manual checklist covering every functional requirement runs before each release.

### 4.8 Deployment and Operations
- **NFR-45** The frontend builds to static files with `npm run build`.
- **NFR-46** The backend starts with `npm start` and reads all configuration from environment variables.
- **NFR-47** `GET /api/health` supports uptime checks.
- **NFR-48** Production sets `NODE_ENV=production`, which enables secure cookies and hides error details.
- **NFR-49** Unique indexes exist on `projects.slug` and `users.email`.
- **NFR-50** The README covers setup, environment variables, and deployment.

### 4.9 SEO
- **NFR-51** Each page sets a unique `<title>` and meta description.
- **NFR-52** Open Graph tags are set for link previews.
- **NFR-53** `robots.txt` and a sitemap exist, and admin routes are disallowed for crawlers.
- **NFR-54** One `<h1>` per page, with semantic landmarks (`header`, `nav`, `main`, `footer`).

---

## 5. Data Requirements

### 5.1 User
| Field | Type | Required | Constraints |
|---|---|---|---|
| name | string | yes | 1–80 chars |
| email | string | yes | valid, unique, lowercase |
| password | string | yes | bcrypt hash, never returned; minimum 8 chars before hashing |
| role | string | yes | `admin` (default) |
| refreshTokenHash | string | no | SHA-256 hash, never returned |

### 5.2 Project
| Field | Type | Required | Constraints |
|---|---|---|---|
| title | string | yes | 1–120 chars |
| slug | string | yes | unique, generated from title, lowercase, hyphenated |
| description | string | yes | 1–2000 chars |
| techStack | string[] | no | max 20 items, each 1–40 chars |
| repoUrl | string | no | valid http/https URL or empty |
| liveUrl | string | no | valid http/https URL or empty |
| imageUrl | string | no | valid http/https URL or empty |
| featured | boolean | no | default `false` |
| order | integer | no | default `0` |

### 5.3 Profile (single document)
| Field | Type | Required | Constraints |
|---|---|---|---|
| name | string | yes | 1–80 chars |
| headline | string | yes | 1–120 chars |
| bio | string | yes | 1–2000 chars |
| photoUrl | string | no | valid http/https URL or empty |
| location | string | no | max 80 chars |

### 5.4 Skill
| Field | Type | Required | Constraints |
|---|---|---|---|
| name | string | yes | 1–60 chars, unique within category |
| category | string | yes | 1–40 chars (e.g. Frontend, Backend, Tools) |
| level | string | no | one of: Beginner, Intermediate, Advanced, Expert |
| order | integer | no | default `0` |

### 5.5 Experience
| Field | Type | Required | Constraints |
|---|---|---|---|
| role | string | yes | 1–100 chars |
| company | string | yes | 1–100 chars |
| startDate | date | yes | |
| endDate | date | no | empty means current role; must be on or after startDate |
| description | string | no | max 2000 chars |
| order | integer | no | default `0` |

### 5.6 Message
| Field | Type | Required | Constraints |
|---|---|---|---|
| name | string | yes | 1–80 chars |
| email | string | yes | valid, lowercase |
| message | string | yes | 10–2000 chars |
| read | boolean | no | default `false` |
| createdAt | date | yes | generated |

---

## 6. API Contract

**Success:** `{ "success": true, "data": ... }` (or `"message"` for actions with no data)
**Error:** `{ "success": false, "message": "..." }`

| # | Method | Path | Auth | Request | Success | Errors |
|---|---|---|---|---|---|---|
| 1 | GET | `/api/health` | none | — | 200 `{ status: "ok" }` | — |
| 2 | POST | `/api/auth/login` | none | `{ email, password }` | 200 `{ accessToken, user }` + refresh cookie | 401, 422, 429 |
| 3 | POST | `/api/auth/refresh` | refresh cookie | — | 200 `{ accessToken, user }` + rotated cookie | 401 |
| 4 | POST | `/api/auth/logout` | refresh cookie | — | 200 `{ success }` | — |
| 5 | GET | `/api/auth/me` | Bearer | — | 200 `{ user }` | 401 |
| 6 | GET | `/api/projects` | none | — | 200 `{ data: Project[] }` | — |
| 7 | GET | `/api/projects/:slug` | none | — | 200 `{ data: Project }` | 404 |
| 8 | POST | `/api/projects` | Bearer | Project fields | 201 `{ data }` | 401, 422 |
| 9 | PATCH | `/api/projects/:id` | Bearer | Any subset of Project fields | 200 `{ data }` | 401, 404, 422 |
| 10 | DELETE | `/api/projects/:id` | Bearer | — | 200 `{ success }` | 401, 404 |
| 11 | GET | `/api/profile` | none | — | 200 `{ data: Profile }` | 404 |
| 12 | PUT | `/api/profile` | Bearer | Profile fields | 200 `{ data }` | 401, 422 |
| 13 | GET | `/api/skills` | none | — | 200 `{ data: Skill[] }` | — |
| 14 | POST | `/api/skills` | Bearer | Skill fields | 201 `{ data }` | 401, 422 |
| 15 | PATCH | `/api/skills/:id` | Bearer | Any subset of Skill fields | 200 `{ data }` | 401, 404, 422 |
| 16 | DELETE | `/api/skills/:id` | Bearer | — | 200 `{ success }` | 401, 404 |
| 17 | GET | `/api/experience` | none | — | 200 `{ data: Experience[] }` | — |
| 18 | POST | `/api/experience` | Bearer | Experience fields | 201 `{ data }` | 401, 422 |
| 19 | PATCH | `/api/experience/:id` | Bearer | Any subset of Experience fields | 200 `{ data }` | 401, 404, 422 |
| 20 | DELETE | `/api/experience/:id` | Bearer | — | 200 `{ success }` | 401, 404 |
| 21 | POST | `/api/contact` | none | `{ name, email, message }` | 201 `{ message }` | 422, 429 |
| 22 | GET | `/api/contact` | Bearer | — | 200 `{ data: Message[] }` | 401 |
| 23 | PATCH | `/api/contact/:id` | Bearer | `{ read: true }` | 200 `{ data }` | 401, 404 |

Rate limit `429` applies to the contact endpoint as well (for example, 5 submissions per hour per IP).

---

## 7. Validation Rules

Define these once in the backend and mirror them in the frontend Yup schemas.

- **Email:** required, valid format, max 254 characters
- **Password (login):** required. Minimum 8 characters applies to seeding.
- **Text fields:** trimmed before length checks. Empty strings after trimming count as missing.
- **URLs:** optional, must be `http` or `https`
- **Dates:** valid ISO dates. `endDate` must not precede `startDate`.
- **Skill level:** must be one of the four allowed values
- **Contact message:** 10–2000 characters

---

## 8. Auth Flow

1. Client posts credentials to `/api/auth/login`.
2. Server verifies the password, returns a 15-minute access token in the body, and sets a 7-day refresh cookie. It stores the refresh token's hash on the user.
3. Client keeps the access token in memory and sends `Authorization: Bearer <token>`.
4. On a `401`, the client calls `/api/auth/refresh` once, retries the request, and logs out if the refresh fails.
5. Each refresh rotates the refresh token and replaces the stored hash, so the old token is invalid.
6. Logout clears the stored hash and the cookie on the server.
7. On page load, the client calls `/api/auth/refresh` to restore a valid session.

---

## 9. Frontend Route Map

| Path | Access | Screen |
|---|---|---|
| `/` | public | Home |
| `/about` | public | About |
| `/skills` | public | Skills |
| `/experience` | public | Experience |
| `/projects` | public | Projects list |
| `/projects/:slug` | public | Project detail |
| `/contact` | public | Contact form |
| `/login` | guests only | Login |
| `/admin` | signed in | Admin dashboard (projects, profile, skills, experience) |
| `/admin/messages` | signed in | Messages inbox |
| `*` | public | Not found |

---

## 10. Build Phases

| Phase | Outcome | Done when |
|---|---|---|
| 0. Preparation | Repo, tools, content gathered | Repo exists, MongoDB connects, content drafted |
| 1. Backend foundation | Express, middleware, health check, error handling | `/api/health` works, models create documents |
| 2. Backend features | Auth, projects, profile, skills, experience, contact, seed | Every row of the API contract behaves as specified |
| 3. Backend tests and docs | Integration tests, API documentation | Tests pass, API documented |
| 4. Frontend foundation | Vite, Tailwind theme, Redux, RTK Query, routing, layout | All routes render, app builds with no type errors |
| 5. Public pages | Home, About, Skills, Experience, Projects, Contact | Pages match design and handle every API state |
| 6. Auth and admin | Login, session restore, protected routes, admin CRUD, inbox | Full login, manage, and logout cycle works |
| 7. Polish and accessibility | Animations, keyboard, contrast, responsive checks | Lighthouse 90+ on Home and Projects |
| 8. Testing and QA | Automated tests, manual checklist, browser matrix | Tests pass, checklist complete |
| 9. Deployment | Hosted API, database, frontend, cookies verified | Live site works end to end |
| 10. Launch | Release tag, README with live URLs, v2 backlog | `v1.0.0` tagged |

---

## 11. Definition of Done (v1)

1. Every functional requirement in Section 3 works on desktop and mobile.
2. Every NFR in Section 4 is met, or has a documented exception.
3. The running backend matches the API contract in Section 6, and tests pass.
4. Lighthouse scores are 90+ for Performance, Accessibility, Best Practices, and SEO on Home and Projects.
5. The site runs on production URLs with HTTPS and working cookies.
6. The repository has a README, `.env.example` files, and a tagged release.

---

## 12. Open Items

- **Domain:** deferred. Confirm cookie and CORS settings once a domain is chosen (see NFR-8 and NFR-13).
- **Resend account:** needed before Step 6 (contact API). Store the API key only in `.env`.
- **Content:** name, headline, bio, photo URL, projects, skills, and experience to be provided before Phase 5.