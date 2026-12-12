# Aloe

Aloe is the public, evidence-led website verification interface for Ottimo Performance Verification. It is a standalone public site repo for the second interface: a content/marketing front end that can consume the shared Ottimo packages and demonstrate the core finding-to-action logic.

This repo is intentionally independent of the main authenticated application. It does not require Supabase, auth, or the audit API yet.

## What it is

- A public site for verification: landing, what Ottimo does, full local setup, pricing, sign-in link, terms, contact and privacy, plus methodology and a labelled sample audit.
- A React + TypeScript + Vite app with ESLint, TypeScript, Playwright E2E smoke, internal-link checks and a performance budget.
- Consumes `@ottimo/components` for the shared design system and `@ottimo/contracts` for plan and domain facts.
- Demonstrates `@ottimo/engine/core` by turning sample findings into prioritised actions. The browser bundle uses the pure core module only; it does not load the Playwright-based browser entry point.

## What it is not

- Not the main Ottimo app and not a replacement for it.
- Not a live audit engine. The sample is illustrative and clearly labelled.
- Not a backend or monitoring system. Contact uses Netlify Forms; there is no published email address and no auth on this site.

## Stack

- Vite 7
- React 19
- React Router 7
- TypeScript 5.9
- ESLint 9 with TypeScript, React Hooks and React Refresh plugins
- Playwright Test for public-page smoke and internal-link checks
- `@ottimo/components` (file dependency: `../ottimo-split/components`)
- `@ottimo/contracts` (file dependency: `../ottimo-split/contracts`)
- `@ottimo/engine` (file dependency: `../ottimo-split/engine`, imported via `./core`)

## Develop

From this directory, with the sibling split repos checked out under `source/ottimo-split`:

```bash
npm install
npm run dev
```

For the full local check:

```bash
npm run lint
npm run build
npm run test:e2e
npm run test:links
npm run test:performance
```

`test:e2e` starts a preview server on `:4173` and checks every public page, the required CTA, Shopify appearing once in the FAQ, pricing facts from `@ottimo/contracts`, the sign-in link to the current app, the contact form and the absence of `mailto:` links. `test:links` is the same internal-link sweep as a standalone check. Run `npm run build` first; E2E serves `dist/` through Vite preview.

The dev server runs on `http://127.0.0.1:5174`. The file dependencies point at the sibling checkouts, so changes in the shared packages are picked up when Vite watches them. A rebuild of a shared package may still be required for changes that affect its published `dist/` output.

If the sibling layout is different, update the `file:` paths in `package.json` before installing.

## Build

```bash
npm run build
```

This runs the TypeScript project build and a production Vite build. Output goes to `dist/`.

```bash
npm run preview
```

## Clean build and Netlify

The app consumes shared packages by relative file path (`../ottimo-split/*`), which is ideal for local development but not a standalone clone. `site-rev.txt` pins the shared commits used for clean builds.

A clean clone build:

```bash
git clone https://github.com/ottimosite/aloe.git
cd aloe
npm ci
NETLIFY=true OTTIMO_SPLIT_DIR=/tmp/ottimo-split npm run build
```

`prebuild` runs `scripts/prepare-site-build.mjs`. When the sibling checkouts exist it skips; when forced by `NETLIFY=true` or `OTTIMO_SPLIT_DIR`, it clones and builds the pinned shared packages into the split directory, then repoints `node_modules/@ottimo/*` at the built output. The shared repos are public, so the build clones them anonymously and no `API_REPO_TOKEN` is required.

On Netlify, `npm run build` triggers the same prebuild. The build command publishes `dist/`; the shared repos are public, so no token is required for the current setup.

## CI

`.github/workflows/ci.yml` runs on pull requests and pushes to `main`: install, lint, typecheck, a clean build with pinned shared packages via `NETLIFY=true` / `OTTIMO_SPLIT_DIR`, Playwright Chromium installation, E2E smoke plus internal links, and the performance budget. The build prep rewrites contracts' extensionless relative imports to `.js` for Node ESM and clones public repos without `API_REPO_TOKEN`; a CI grep step fails if that token reference returns. It does not deploy. Netlify deploy previews are disabled; production builds happen only when Adrian merges.

## Verification performed

On the `feat/aloe-public-pages` branch:

- `npm run lint` and `npm run build` pass.
- `npm run test:e2e` passes 26/26 tests, covering all public routes, internal links from each route, the required CTA, Shopify appearing once in the FAQ, pricing facts from `@ottimo/contracts`, the sign-in link, the contact form (no `mailto:`), and the local-setup content.
- `npm run test:links` passes 10/10 standalone link checks.
- `npm run test:performance` passes: 318.0 kB JS / 500 kB, 32.4 kB CSS / 150 kB, 1.2 kB HTML / 30 kB.
- Clean clone of the branch: `npm ci`, then `NETLIFY=true OTTIMO_SPLIT_DIR=/tmp/ottimo-split npm run build` with `API_REPO_TOKEN` unset. It clones and builds pinned contracts `562400e`, engine `62fe68b`, and components `5fef8ed`; the prep checks out the pinned SHA after cloning and rewrites contracts' extensionless relative imports to `.js` for Node ESM. The app then builds and all 26 E2E tests pass.

Live Netlify deployment and full browser QA are not claimed here; the branch PR is the handoff for Adrian to merge.

## Repository layout

```
.
├── index.html
├── netlify.toml
├── package.json
├── playwright.config.ts
├── site-rev.txt
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── eslint.config.js
├── e2e/
│   ├── links.spec.ts
│   └── public-pages.spec.ts
├── public/
│   └── favicon.svg
├── scripts/
│   ├── check-performance-budget.mjs
│   └── prepare-site-build.mjs
└── src/
    ├── App.tsx
    ├── content/
    │   ├── legal.ts
    │   ├── site.ts
    │   └── ...
    ├── components/
    │   └── SiteLayout.tsx
    └── pages/
        ├── Home.tsx
        ├── Verification.tsx
        ├── Methodology.tsx
        ├── Pricing.tsx
        ├── SampleAudit.tsx
        ├── LocalSetupPage.tsx
        ├── SignInPage.tsx
        ├── LegalPages.tsx
        └── NotFound.tsx
```

## Licensing

MIT, consistent with the Ottimo split repos. See `LICENSE`.