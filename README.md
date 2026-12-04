# Josiah Murray

Portfolio site for Josiah Murray, videographer and Director of Photography based in West Yorkshire.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

Until Webflow is connected, projects and short updates live in:

- `content/projects.json`
- `content/posts.json`

Each project and each update has its own URL (`/gallery/[slug]`, `/updates/[slug]`) for SEO.

Longer writing is a separate blog at `/blog`, edited in Sanity Studio at `/studio`. Updates stay as the short dated notes already on the site. The blog does not replace them.

Leave `thumbnail` / `cover` as `null` to keep the labelled placeholder boxes. When you have files, put a path or URL in those fields.

## Webflow CMS

Set `CMS_PROVIDER=webflow` and the collection IDs. Pages already call `getProjects()` / `getPosts()` | they do not read JSON directly.

### Env

Copy `.env.example` to `.env.local`:

- `CMS_PROVIDER=local` (default) or `webflow`
- `WEBFLOW_API_TOKEN`
- `WEBFLOW_SITE_ID` (kept for reference; items are fetched by collection ID)
- `WEBFLOW_PROJECTS_COLLECTION_ID`
- `WEBFLOW_POSTS_COLLECTION_ID`
- `REVALIDATE_SECRET` | shared secret for `POST /api/revalidate`
- `SITE_URL` or `NEXT_PUBLIC_SITE_URL` | canonical site URL for the sitemap, metadata and JSON-LD. Falls back to `https://www.josiah.video` when unset.

## Blog (Sanity)

Josiah writes posts in the embedded Studio at `/studio` on the live site (locally: `http://localhost:3000/studio`). Log in with the Sanity account that can edit project `g0plsk9e`.

Public reads use the dataset directly and do not need an API token. Project id and dataset fall back to `g0plsk9e` / `production` when these are unset:

- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`

Blog pages refresh about once a minute, so a new post shows up without a redeploy. For instant updates, set `SANITY_REVALIDATE_SECRET` and add a Sanity webhook:

- URL: `https://www.josiah.video/api/revalidate/sanity`
- Method: POST
- Filter: `_type in ["post", "category"]`
- Projection: `{_type, slug}`
- Secret: the same `SANITY_REVALIDATE_SECRET`

The dataset must stay public. `/studio` is disallowed in `robots.txt`.

### Collection fields (match these slugs)

**Projects:** `name`, `slug`, `client`, `location`, `year`, `role`, `description`, `featured` (switch), `featuredorder` (number), `thumbnail` (image), `body` (rich text), `seotitle`, `seodescription`

**Updates:** `title`, `slug`, `date`, `excerpt`, `body`, `cover`, `seotitle`, `seodescription`

After publishing in Webflow, POST to `/api/revalidate?secret=YOUR_SECRET` (or send header `x-webflow-secret`).

## Booking + contact

- `/book` | custom calendar, weekdays 10:00–16:00 Europe/London (`lib/booking.ts`)
- `/contact` | name, email, message

Both POST to API routes. Optional:

- `BOOKING_WEBHOOK_URL`
- `CONTACT_WEBHOOK_URL`

Google Calendar: add event creation in `app/api/book/route.ts` where the comment is. The payload is already `{ name, email, company, message, date, time }`.

## Motion (off)

`lib/motion/config.ts` has `MOTION_ENABLED = false`. Layout can move around without Lenis / GSAP. Sections are already tagged (`data-reveal`, `data-parallax`). Flip the flag when you want smooth scrolling, reveals, and parallax. `prefers-reduced-motion` still wins.

## Fonts + colour

- Roboto Mono: headings, nav, captions
- Inter Light (300): body
- Inter Semibold (600): buttons and bold names

Tokens in `app/globals.css`: White `#f6f6f6`, Summer `#fbfdac`, Winter `#c1d0e6`, Spring `#d4f0c8`, Midnight `#040a12`.
