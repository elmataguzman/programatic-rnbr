# Runbear Use Case (Support) – Production Tailwind CSS Build

## What’s in this folder
- `use-cases-support.html` – Updated HTML that links to `/assets/css/use-cases.css` (no Tailwind CDN).
- `src/styles/use-cases.input.css` – Tailwind entry file (`@tailwind base/components/utilities`) + a few global tweaks.
- `tailwind.config.cjs` – Theme extensions copied from the original runtime Tailwind config.
- `postcss.config.cjs` – PostCSS pipeline (Tailwind + Autoprefixer).
- `public/assets/css/use-cases.css` – **Build output** (placeholder in this export; will be overwritten by the build).

## Build (CI / local)
1) Install deps:
   npm install

2) Generate production CSS:
   npm run build:css

3) (Optional) Watch during development:
   npm run watch:css

## Deploy
- Publish `public/assets/css/use-cases.css` to your static assets path (so `/assets/css/use-cases.css` resolves).
- Replace the current production HTML to remove:
  - `<script src="https://cdn.tailwindcss.com"></script>`
  - runtime `tailwind.config = {...}`

## Notes
- The compiled CSS eliminates runtime class scanning and fixes FOUC/LCP regressions caused by Tailwind CDN.
