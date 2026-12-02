# NEXUS Learning — pwarsvibe

A community-built clone of the **NEXUS Learning** edtech platform
(originally at `nexuslearnings.ai.studio/pw`), recreated as our own site in
this repository.

Built with **Next.js 14 (App Router)** + **TypeScript** + **Tailwind CSS**.

## What's included

- **All Batches** (`/pw`) — fetches the live batch catalogue from the source
  API (`/api/batches` → `nexuslearnings.ai.studio/api/batches?limit=100&page=1`)
  with filter tabs (Online / Offline / JEE / NEET / Class 11 / Class 12 / UPSC /
  GATE / Olympiad), live search, and "Load More" pagination. When the host has
  no network egress it falls back to 20 baked-in real batches.
- **Batch Overview / Enroll** (`/pw/enroll?id=&batchid=`) — banner, "This
  Batch Includes", Demo Videos, "Know Your Teachers", and a sticky enroll card.
- **Subjects** (`/pw/subjects?batch_id=&name=`) — per-batch subject list with
  lecture & chapter counts.
- **Demo Videos** (`/pw/demo_video?id=&batch_name=`) — sample lecture grid.
- Top **Navbar** with profile slide-over, **Footer**, and a friendly **404**.

All batch data is sourced from the original site's JSON API; per-batch detail
pages are templated from the real Arjuna JEE 2027 batch (subjects, teachers,
demo videos). Batch imagery is hot-linked from the original `static.pw.live`
CDN.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
# or
npm run build && npm run start
```

## Project structure

```
app/
  layout.tsx          # root layout (fonts, metadata)
  page.tsx            # redirects to /pw
  not-found.tsx       # 404
  api/batches/route.ts # proxies the live source API (with fallback)
  pw/
    layout.tsx        # Navbar + Footer shell
    page.tsx          # All Batches (live API fetch, filters, search, load-more)
    enroll/page.tsx   # Batch overview / enroll
    subjects/page.tsx # Subjects list
    demo_video/page.tsx
components/
  Navbar.tsx  Footer.tsx  BatchCard.tsx
lib/
  data.ts             # API fetch + fallback batches, teachers, detail builder
```

> Note: the project pins Next.js 14.2.35 (the latest patched 14.2.x). `npm
> audit` flags advisories that are only fully resolved in Next 16; those affect
> self-hosted image optimization, middleware/i18n, and server-action features
> this site does not use. Upgrade when you're ready to move to React 19 / Next 16.
