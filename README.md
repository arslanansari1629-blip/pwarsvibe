# ⚡ PWVibe — PW Learning Platform Clone

A full front-end clone of the **PW Studio** learning platform
(`nexuslearnings.ai.studio/pw`), built in this repository. It reproduces the
platform's course experience: a browsable **catalog of all batches**,
**batch detail pages** with subjects & syllabus, and **subject pages** listing
every chapter with its lecture / notes / practice-sheet counts, plus faculty info.

## What's included

- **Home / catalog** — the complete live batch catalog (images, fees, dates,
  language), paginated.
- **Batch page** — full batch metadata (fee, validity, description) and the
  full subject roster for the course.
- **Subject page** — every chapter of a subject, with counts of lectures
  (🎬), notes (📄) and practice sheets / DPPs (✏️), plus a sidebar of subjects
  and the faculty list.
- **Full syllabus data** — the **Brahmastra (Crash Course) UP Board 2027
  Class 10th** batch is fully captured: 11 subjects, 170 chapters, 78
  lectures, 133 notes and 32 practice sheets.

## How the data works

`js/api.js` is a data layer that talks to the official **PenPencil** API
(the same upstream the PW Studio app uses) using only the **token-free public
endpoints**, and **falls back to the bundled offline seed** (`data/seed.json`)
if the network is unavailable:

| Feature | Live endpoint |
|---|---|
| Batch catalog | `GET https://www.learnxpw.site/api/AllBatches?page=N` |
| Batch details + subjects | `GET https://api.penpencil.co/v3/batches/{id}/details` |
| Chapters (topics) of a subject | `GET https://api.penpencil.co/v1/batches/{id}/subject/{subjectId}/topics?page=N` |

> The per-chapter **lecture/notes/DPP item lists** on the source site are
> behind a login (Bearer token — the backend returns `401 AUTH_1003` without
> one), so this clone renders the complete **syllabus with per-chapter
> resource counts** from the public API — matching exactly what a logged-out
> visitor can see.

## Run locally

```bash
python3 -m http.server 4321
# open http://localhost:4321
```

## Deploy (Vercel)

This is a static site — deploy by pointing Vercel at the repository root.
Routes are hash-based (`#/batch/{id}`, `#/subject/{batchId}/{subjectId}`),
so no server config is needed.

## Structure

```
index.html       # app shell
css/style.css    # dark-theme UI
js/api.js        # data layer (live API + seed fallback)
js/app.js        # hash router + renderers
data/seed.json   # offline course content + catalog
vercel.json      # Vercel config
```
