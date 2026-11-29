# Portfolio — Christoforos Vradis

Personal portfolio built with [Astro](https://astro.build). Fully static, deployed to GitHub Pages.

Live at **https://akuma-phawx.github.io/portfolio/**

## Run locally

```bash
npm install
npm run dev       # http://localhost:4321/portfolio/
npm run build     # outputs to dist/
npm run preview
```

Node 22.23+ is required.

## Where to edit things

| What | File |
| --- | --- |
| Name, bio, interests, email, socials, experience, skills | `src/data/site.ts` |
| Calendar: activities, usual week, days off / exceptions | `src/data/schedule.ts` |
| Projects (one Markdown file each) | `src/content/projects/*.md` |
| Blog posts | `src/content/blog/*.md` |
| Colours, fonts, spacing | `src/styles/global.css` (`:root` variables) |

### Projects

Each project is a Markdown file. Frontmatter:

```yaml
---
title: MyBookInk
summary: One-line description shown on the card.
role: Contributor
period: 2025 — now
stack: [Astro, TypeScript]
color: '#F5B86B'        # matches the calendar colour
url: https://example.com # optional
repo: https://github.com/... # optional
cover: ./mybookink.png  # optional, image next to the .md file
order: 2
featured: true          # show on the home page
---
Body text for the project page…
```

### Calendar

The calendar starts on 16 Nov 2026 and is built in three layers (later wins):

1. **Usual week** in `src/data/schedule.ts`: Booking.com on weekdays, evenings and weekends free.
2. **Agenda** in `src/data/agenda.json`, generated from the Life Plan sheet: Puerto Ink Academy,
   MyBookInk and VPP sessions, days off (shown as *Holiday*), on-call and public holidays. Only
   work-related facts are written; nothing else from the sheet is published. To refresh it:

   ```bash
   # Google Sheets → File → Download → Microsoft Excel (.xlsx)
   pip install openpyxl
   python3 scripts/sync_life_plan.py "path/to/Life Plan.xlsx"
   ```

   Session times are set at the top of the script (evenings 19:00–22:00 on workdays,
   from 11:00 on days off).
3. **Overrides** in `src/data/schedule.ts` for quick one-off changes:

```ts
export const overrides = [
  { date: '2026-12-25', label: 'Christmas', items: [] },
  { from: '2027-01-02', to: '2027-01-09', label: 'Travelling', items: [] },
];
```

The browser works out "today" and the "now / next" status in Amsterdam time, so the page stays
current without rebuilding. Visitors can page between weeks and jump via the month view.

### Blog

Add `src/content/blog/my-post.md` with `title`, `description`, `date` (and optionally `tags`,
`draft: true`).

### Contact form

Create a free form at [Formspree](https://formspree.io) and put its ID in `formspreeId` in
`src/data/site.ts`. Until then, the form opens the visitor's mail app addressed to `email`.

## Deployment

`.github/workflows/deploy.yml` builds and deploys on every push to `main` (and weekly).
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Using a custom domain? Set `site` in `astro.config.mjs` to the domain, remove `base`, and add the
domain in Settings → Pages.
