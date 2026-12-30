# CLAUDE.md

Guidance for Claude Code when working in brandonvtaylor-com.

## Project Overview

Personal site for Brandon V. Taylor — a static **Astro** site hosted on **AWS Amplify** (app `d2ogtzfa2v7un`, us-west-2), served at brandonvtaylor.com. Single `main` branch; **deploy = push to `main`** (Amplify builds + deploys automatically). No app; Playwright tests (`npm test`) run against the built site.

## Development Commands

```bash
npm run dev       # astro dev (local dev server)
npm run build     # astro build → dist/ (exactly what Amplify runs)
npm run preview   # astro preview (serve the built site)
npm run resume:pdf  # build, then print /resume-pdf → public/Brandon-Taylor-Resume.pdf (commit the PDF)
```

## Repository Layout

- `src/pages/` — routes: `index.astro` is the persona chooser; `product`, `engineering`, `science`, `management` are the persona views; `all.astro` is the classic everything-on-one-page site; `apps/[slug].astro` is a product's detail page (pitch, features, screenshots); `resume.astro`; `resume-pdf.astro` is the unlinked print layout the résumé PDF is generated from — edit `resume.ts`, then run `npm run resume:pdf`.
- `src/layouts/` — page shells: `Base.astro` (classic `/all` + `/resume`), `View.astro` (chooser + persona views: head, "Viewing as" switcher, footer; pages theme it via `--view-*` CSS vars).
- `src/components/` — Astro components (`Experience.astro`, `Projects.astro`).
- `src/data/` — content data: `resume.ts` (shared facts), `views.ts` (persona list + view-only copy like case studies and the memo), `products.ts` (copy for the `/apps/<slug>` pages, matched by `slug` to `projects` in `resume.ts`; a new project with `offResume` stays off the résumé). Screenshots show each app's sample data, never real names or places; a test fails if a private name reaches `dist/`.
- `public/` — static assets served as-is.
- `astro.config.mjs` — Astro config. `amplify.yml` — Amplify build (`npm run build`, artifacts in `dist/`).

## Deploy

There is no separate deploy step — **pushing to `main` is the deploy**: Amplify rebuilds and serves the new `dist/`. Use the global `/ship-it` skill (shared [`rufbulldog/dev-utils`](https://github.com/rufbulldog/dev-utils) `claude-global/skills/ship-it`), driven by this repo's profile [`.claude/ship.md`](.claude/ship.md): build check (`npm run build` must pass, or Amplify fails the same way) → spec reconcile → commit → push.

## Shared tooling (from rufbulldog/dev-utils)

- **Specs** — `docs/spec/` (config in `spec.config.json`). The spec engine lives in the `dev-utils` monorepo at `packages/spec` (package `@rufbulldog/spec`); it's on PATH as the `spec` binary via a global `npm link` (symlink → `dev-utils/packages/spec/dist/cli.js`, so the package must be built). It parses `.astro` frontmatter, so pages + components are covered. Subcommands: `spec extract` (regenerate specs), `spec audit` (check L4 docs like this file for drift), `spec context` (bundle relevant specs for a topic). Run `spec extract` after changes (`/ship-it` does this); `/spec-context <topic>` for planning, `/spec-audit` to check drift.
  - Not on PATH? `cd ../dev-utils/packages/spec && npm run build && npm link`.

## Conventions

- Astro components are TypeScript frontmatter between `---` fences + an HTML-ish template below.
- No ESLint/Jest here — those shared presets are Expo / React Native flavored and don't apply to Astro.
- Keep it simple; it's a content site.
