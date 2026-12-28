# jonathansamuel.dev

Multi-page personal portfolio and engineering blog for **Jonathan Samuel** — Principal Software Engineer, Applied AI at Dell Technologies.

## Stack

- **Tailwind CSS v4** (`@tailwindcss/vite` + semantic Dark / Light / Auto `@theme` tokens in `src/style.css`)
- **Vite 6** multi-page static build (`vite.config.js`)
- **Self-hosted variable fonts** (`Space Grotesk`, `Inter`, `JetBrains Mono` via `@fontsource-variable/*`)
- **GitHub Actions → GitHub Pages** automated build & deploy (`.github/workflows/deploy.yml`)

## Pages

- `/` — Home (Hero, Interactive Silicon-to-Service Architecture Explorer, Selected Work & Latest Writing previews)
- `/projects/` — Filterable 6-project showcase with bespoke inline SVG schematics and Case Study modals
- `/experience/` — Profile, Technical Stack, Experience Timeline, Education, Interactive Print-Ready Resume, and Patents
- `/writing/` — Filterable essay index
- `/writing/<slug>/` — Standalone full-page essays generated from `src/posts.js` via `scripts/generate-posts.mjs`
- `/contact/` — Social links (GitHub, LinkedIn, X) and direct contact overview

## Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which regenerates the essay pages, builds `dist/` (including `public/CNAME` for `jonathansamuel.dev`), and deploys to GitHub Pages.
