# Nandita Nair — Portfolio

Static engineering portfolio built with Vite, React, TypeScript, Tailwind CSS, Framer Motion, self-hosted `@fontsource` typography (`Bricolage Grotesque` and `Public Sans`), and Canvas 2D.

## Quick Start

```bash
npm install
npm run dev
```

If port `5173` is already in use by another project, specify a different port:

```bash
npm run dev -- --port 5174
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Site Overview

- **Hero Data Field:** Interactive Canvas 2D network of five skill clusters and named project/research nodes (using dashed rings for in-progress and submitted work), paired with Spotlight Studio cursor interactions.
- **About:** Four-track engineering mural covering software engineering, AI/ML, empirical research, and hardware prototyping.
- **Work:** Tabbed showcase (*Software*, *Research*, *Hardware*) with custom conceptual visuals, interactive architecture diagrams inside project detail modals, and keyboard-accessible focus trapping.
- **Research:** Submitted manuscripts (`Submitted, awaiting decision`) with a walk-forward validation pipeline graphic, PR-AUC comparison bars, and IoT sensor drift synthesis.
- **Stack Map:** Interactive technical constellation linking project/research nodes to clustered technologies (with dashed markers for technologies only planned in LedgerFlow).
- **Journey Map:** Responsive winding route across education, hackathons, classroom deployment, research submissions, leadership, and ongoing builds.
- **Contact:** One-click email copy toast, resume PDF download/view, and external profile links.

## Updating Content via Data Files

All portfolio content lives in typed data files under `src/data/` so updates do not require editing UI components:

- `src/data/profile.ts`: Name, location, academic summary, headline/subline, resume filename, email, and public links.
- `src/data/projects.ts`: Software, research, and hardware items.
  - Set `visibility: 'public'` to render an item across Work, the Hero data field, and the Stack Map, or `'hidden'` to keep pending entries unpublished.
  - Allowed `status` values: `'Deployed in a classroom'`, `'Completed prototype'`, `'Implemented'`, `'Submitted, awaiting decision'`, `'In progress'`, `'Hackathon project'`.
  - Optional `architecture` renders an interactive layer strip inside the detail modal.
- `src/data/research.ts`: Manuscript details, cross-validation PR-AUC bar data, and literature review gaps/directions.
- `src/data/skills.ts`: Skills grouped by cluster (`AI/ML`, `Backend`, `Data`, `Systems and tools`, `Hardware and IoT`). Mark `inProgressOnly: true` for technologies only used in planned work.
- `src/data/journey.ts`: Winding journey milestones (`stage`, `period`, `icon`, `isDashed`, `visibility`).

### Resume PDF

The downloadable resume is served from `public/Nandita-Nair-Resume.pdf`. To replace it with another PDF file, overwrite that file or update `resumeFileName` in `src/data/profile.ts`.

## Deploying as a Static Site

`vite.config.ts` uses `base: './'`, so `dist/` works at both root domains and subpath URLs.

### Vercel
1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Framework preset: **Vite**, Build command: `npm run build`, Output directory: `dist`.

### Netlify
1. Push the repository to GitHub.
2. Create a new site from Git in Netlify.
3. Build command: `npm run build`, Publish directory: `dist`.

### GitHub Pages
1. Run `npm run build` or configure a GitHub Actions workflow using `actions/upload-pages-artifact` on `./dist` and `actions/deploy-pages`.
2. Ensure GitHub Pages source is set to **GitHub Actions** (or serve the `dist/` directory).
