# WTC Nepal CMS/API

A lightweight Strapi v4-compatible replacement for the existing WTC Nepal Next.js website. It exposes public REST routes under `/api`, stores content in Turso/libSQL, and includes an authenticated dashboard for content management.

## Stack

- Next.js App Router + TypeScript
- Turso/libSQL via `@libsql/client`
- Drizzle ORM
- Tailwind CSS
- Email/password admin login with hashed password and encrypted JWT cookie

## Environment

Copy `.env.example` to `.env`:

```bash
TURSO_DATABASE_URL=file:local.db
TURSO_AUTH_TOKEN=
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-me-now
# ADMIN_PASSWORD_HASH=
AUTH_SECRET=replace-with-at-least-32-random-characters
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
```

For production, prefer `ADMIN_PASSWORD_HASH`:

```bash
npm run admin:hash -- your-secure-password
```

Use the generated hash as `ADMIN_PASSWORD_HASH` and remove `ADMIN_PASSWORD`.

## Local Setup

```bash
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

Open:

- Dashboard: `http://localhost:3000/dashboard`
- API root: `http://localhost:3000/api`

## Public API Compatibility

The old frontend can switch:

```ts
BaseUrl = "https://new-cms-domain.com/api";
```

Media URLs are stored as absolute URLs. Update the old `imageUrl` helper to avoid prefixing absolute URLs:

```ts
export const imageUrl = (path = "") => {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return "https://new-cms-domain.com" + path;
};
```

Supported legacy routes include:

- `GET /api/products?populate=*&pagination[start]=0&pagination[limit]=8&sort=rank:asc`
- `GET /api/products/:id?populate=*`
- `GET /api/product-categories?populate=*`
- `GET /api/news-and-events?populate=*&sort=rank:asc`
- `GET /api/news-and-events/:id?populate=*`
- `GET /api/tsts?populate=*`
- `GET /api/customers?populate=*`
- `GET /api/faq-question-and-answers?populate=*`
- `GET /api/vison-and-mission-and-values?populate=*`
- `GET /api/banners?populate=*`
- `GET /api/team-members?populate=*&sort=rank:asc`
- `GET /api/out-teams?populate=*&sort=rank:asc`
- `GET /api/meet-our-directors?populate=*`
- `GET /api/about-banner?populate=*`
- `GET /api/contact-section?populate=*`
- `GET /api/footer-sections?populate=*`
- `GET /api/popup-banners?populate=*`
- `GET /api/our-partners?populate=*`
- `GET /api/Our-partner?populate=*`
- `GET /api/testimonials?populate=*`
- `POST /api/contacts`
- `POST /api/email-collections`
- `POST /api/sc-xcs`

`populate=*` is accepted and ignored. Public GET routes return only published records.

## Media

There is no file storage. Upload images, PDFs, brochures, and resumes elsewhere, then paste absolute URLs into dashboard fields such as `Image URL`, `Brochure URL`, `Partner URL`, or `Link URL`.

Career applications still accept the old multipart submission to `/api/sc-xcs`. If `files.Resume` is posted, the app stores filename, MIME type, and size only.

## Database

The initial migration lives in `drizzle/0000_initial.sql`.

Run migrations:

```bash
npm run db:migrate
```

Seed sample WTC Nepal-style content:

```bash
npm run db:seed
```

To point at Turso, set:

```bash
TURSO_DATABASE_URL=libsql://your-db.turso.io
TURSO_AUTH_TOKEN=your-token
```

## Deploy

Deploy this project separately from the existing frontend. Set all environment variables in the host, run the migration against Turso, then deploy the app. The public API base will be:

```text
https://new-cms-domain.com/api
```

The existing frontend should only need the API base URL change and the absolute-URL-aware `imageUrl` helper above.
