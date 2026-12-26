# Precision Works

Portfolio site for Kishan Eshwar, Barrett Honors mechanical engineering student and researcher at Arizona State University.

Live site: [https://kishaneshwar1030-collab.github.io/Kishan-Personal/](https://kishaneshwar1030-collab.github.io/Kishan-Personal/)

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The production build uses `base: /Kishan-Personal/` so assets resolve on GitHub Pages project hosting. To serve from the domain root (for example after adding a custom domain), set `VITE_BASE_PATH=/` before building.

## Deploy

Pushes to `main` build `dist/` and publish it to GitHub Pages through `.github/workflows/deploy-pages.yml`. The workflow can also be started manually with `workflow_dispatch`. In the repository settings, set Pages source to **GitHub Actions**.
