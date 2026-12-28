# jonathansamuel.dev

Personal portfolio website for **Jonathan Samuel** — Principal Software Engineer, Applied AI at Dell Technologies.

## Stack

- **Tailwind CSS v4** (`@tailwindcss/vite` + `@theme` design tokens in `src/style.css`)
- **Vite 6** for fast local HMR and production bundling
- **GitHub Actions → GitHub Pages** automated build & deploy pipeline (`.github/workflows/deploy.yml`)

## Features

- Dark architectural design system ("Silicon to Service").
- Interactive **Silicon-to-Service** architecture explorer.
- Filterable **Selected Work** showcase with bespoke inline SVG technical schematics and full case-study modals.
- **Experience Timeline**, **Patents & Recognition** (3 granted + 20+ pending), **Engineering Notes** reader modal, **Interactive Print-Ready Resume**, and Contact section.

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

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds `dist/` (including `public/CNAME` for `jonathansamuel.dev`) and deploys directly to GitHub Pages.
