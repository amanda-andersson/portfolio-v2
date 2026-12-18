# Amanda Andersson — Frontend portfolio

A responsive portfolio built with React 19, TypeScript, Vite and SCSS. The homepage features two projects, an interactive character, a five-theme rotary dial, a slot machine and contact links. The [project data](src/data/projects.ts) supplies both the homepage and the full collection at `/work`.

Navigation uses native links. Both pages read the selected palette from localStorage when available. The site supports keyboard controls and reduced motion. Some colour combinations fall below WCAG AA contrast thresholds. See the [documented limitations](PRD.md#accessibility-and-known-contrast-limitations).

## Local setup

Use Node.js 24 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. No environment variables or Canva export are required. Fonts load from Google Fonts.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build the production site in `dist/` |
| `npm run lint` | Run ESLint |
| `npm run preview` | Serve the latest production build locally |

## Vercel deployment

Import the repository into Vercel with the Vite preset. Use the repository root, `npm run build` and output directory `dist`. Keep [vercel.json](vercel.json) in the root so direct visits and refreshes at `/work` load the React app. Check both routes and reload `/work` on the preview deployment before publishing.
