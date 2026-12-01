# Joshua Wellington — The Digital Universe

Futuristic interactive personal portfolio for **Joshua Wellington** (B.E. Artificial Intelligence & Machine Learning student at E.G.S. Pillay Engineering College, Expected Graduation: 2030).

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Append `?autostart=1` to skip the cinematic intro directly.

## Production Build

```bash
npm run build
npm run preview
```

## Editing Content

All personal data is cleanly decoupled under `src/data/`:

- `src/data/profile.ts` — Name, bio, education, contact links (`githubUrl`, `emailAddress`, `resumePdfUrl`), and AVENIQ entrepreneurial vision.
- `src/data/skills.ts` — Skill Constellation nodes, categories, connections, roles, and project links.
- `src/data/projects.ts` — All six Project Lab case studies (`githubUrl`, `liveDemoUrl`, status, and details) and NEXUS Concept Explorer modules.
- `src/data/milestones.ts` — Academic & engineering milestones.

## Running Logic Unit Tests

```bash
npx --yes tsx --test src/utils/logic.test.ts
```

## Deployment

Build static assets with `npm run build` and deploy the `dist/` directory to Vercel, Netlify, Cloudflare Pages, or any HTTPS static host. Remember to update the canonical URL in `index.html`, `public/robots.txt`, and `public/sitemap.xml` with your live domain.
