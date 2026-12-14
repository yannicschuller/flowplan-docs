<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## This repository

- This is the docs **website** only. The content (pages, `anchor-map.json`, `reference.json`, `screenshots.json`, screenshots) lives in flowplan's `docs/` (`docs/content/**`, `docs/public/**`) and is fetched by `scripts/fetch-content.mjs` into `content/` and `public/` – those paths are in `.gitignore`: never commit them, change the content in flowplan.
- Run locally with a flowplan checkout: `FLOWPLAN_DIR=../flowplan npm run dev` (or `npm run content` for flowplan's main from GitHub, `FLOWPLAN_REF` for another ref).
- Tests here check the website (rendering, routes, search, version-marker badges); the content's checks (links, anchors, word limits, markers, screenshots, reference data) run in flowplan.
- Checks: `npm run content`, then `npm run typecheck`, `npm test`, `npm run build`, `npm run quality`.
