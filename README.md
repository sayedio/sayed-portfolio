# Sayed Sheikh - Portfolio

Personal portfolio and content dashboard built with Next.js 16 (App Router,
Turbopack), React 19, TypeScript and Tailwind CSS. All content (projects,
journey, blog posts, tech stack, theme) is stored in PostgreSQL (Neon) and
edited from a password-protected dashboard at `/dashboard`.

## Features

- Landing page: hero with a canvas wave, about, journey, projects, tech stack,
  blog and contact sections, with 30+ switchable themes.
- Project archive with a case-study page per project (`/archive/[id]`).
- Blog (`/blogs`, `/blogs/[id]`). The header's Resume button links to the
  Google Drive PDF in a new tab (editable in Dashboard -> Header).
- Dashboard for editing every section, with an activity log and web-based
  password change.
- Contact form with rate limiting, stored in the database and optionally
  emailed through Resend.

## Getting started

Requirements: Node.js 20+ and a PostgreSQL database (a free
[Neon](https://neon.tech) project works).

```bash
npm install
cp .env.example .env        # then fill in the values (see below)
npm run dev                 # http://localhost:3000
```

### Environment variables

Copy `.env.example` to `.env`. The real `.env` is git-ignored; never commit it.

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | yes | PostgreSQL connection string. |
| `AUTH_SECRET` | yes | Signs the admin session cookie. At least 32 characters. |
| `ADMIN_EMAIL` | yes | Admin login email; also receives contact-form messages. |
| `RESEND_API_KEY` | no | Sends contact emails. Without it messages are only stored. |
| `ADMIN_INIT_PASSWORD` | seed only | Initial admin password used by the seed script. |

On Vercel, add the same variables under Project Settings -> Environment
Variables.

### Database

`scripts/seed-neon.mjs` creates the tables if they do not exist and seeds the
content. Project data lives in `scripts/data/projects.json`.

```bash
node --env-file=.env scripts/seed-neon.mjs
```

Set `ADMIN_INIT_PASSWORD` for the first run to create the admin user. Without
it the existing admin account is left untouched. After that, change the
password from Dashboard -> Settings.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server. |
| `npm run build` | Production build. |
| `npm start` | Run the production build. |
| `npm run lint` | Lint with ESLint. |

## Security notes

- `/dashboard/*` is protected by `src/proxy.ts` plus server-side checks in
  every server action.
- Login, password change and the contact form are rate limited.
- Secrets only come from environment variables. Rotate `AUTH_SECRET` to log
  everyone out.
