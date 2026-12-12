# Ottimo public site

The public Ottimo website: landing, what Ottimo does, local setup, pricing,
sign-in link, methodology, terms, contact and privacy. The brand everywhere
user-facing is **Ottimo**; this repository's name is an internal codename.

It runs alongside the current Ottimo app. Accounts, workspaces and audits
live in the app — this site links to it (`/start` and `/signin` on
ottimo-site.netlify.app, from the single source in `src/content/site.ts`)
and holds no auth, session or cookie of its own. Contact uses Netlify
Forms; no email address is published.

## How it is built

- React 19 + TypeScript + Vite 7, React Router 7.
- **Prerendered, no flash:** `npm run build` typechecks, builds the client,
  builds an SSR entry (`src/entry-server.tsx`), then
  `scripts/prerender.mjs` renders every public route to static HTML in
  `dist/` with its real markup, title and meta, plus `dist/404.html`,
  `dist/sitemap.xml` and `public/robots.txt`. The client hydrates that
  markup. There is no SPA fallback: unknown routes are a real 404.
- System font stack only — no webfont request, no font flash.
- Animation is transform/opacity only and honours
  `prefers-reduced-motion`.
- Pricing comes from `@ottimo/contracts` (`plans`), never hard-coded here.
- Methodology demonstrates `@ottimo/engine/core` on clearly labelled
  sample findings. There is no sample-audit page.
- UI is owned by `@ottimo/components` (primitives, composites,
  interaction, accessibility — including the site layer). This repo
  owns theme token values, page composition, content and routing:
  `src/styles.css` is theme + composition only, and pages compose
  components instead of re-implementing them.

## Staging

The Netlify site (ottimo-aloe.netlify.app) is staging: `noindex` via the
robots meta in `index.html`, the `X-Robots-Tag` header in `netlify.toml`,
and `Disallow: /` in `public/robots.txt`. Remove all three together only
at real launch. Security headers (CSP, HSTS, Permissions-Policy, nosniff,
Referrer-Policy, X-Frame-Options) are in `netlify.toml`. No secret env
vars belong on this site; it is public-only.

## Develop

With the sibling split repos checked out under `../ottimo-split`
(contracts, engine, components — built, in that order):

```bash
npm install
npm run dev        # http://127.0.0.1:5174
```

Full local check:

```bash
npm run lint
npm run typecheck
npm run build
npm run test:e2e          # serves dist/ via scripts/preview.mjs on :4173
npm run test:links
npm run test:performance  # JS/CSS budgets + prerendered-HTML gate
```

`npm run preview` serves the prerendered `dist/` the way Netlify does
(pretty URLs, real 404) — Vite preview cannot, because its SPA fallback
would serve the home page HTML for every route.

## Clean build and Netlify

`site-rev.txt` pins the shared-package commits for clean builds. A clean
clone build:

```bash
git clone https://github.com/ottimosite/aloe.git
cd aloe
npm ci
NETLIFY=true OTTIMO_SPLIT_DIR=/tmp/ottimo-split npm run build
```

`prebuild` (`scripts/prepare-site-build.mjs`) clones and builds the pinned
public repos without a token and repoints `node_modules/@ottimo/*` at
them. On Netlify, `npm run build` triggers the same prebuild and
publishes `dist/`. Branch deploys and deploy previews stay off; one
production build per merge.

## CI

`.github/workflows/ci.yml` runs on pull requests and pushes to `main`:
install, lint, typecheck, a clean build against the pinned shared
packages, Playwright E2E (public pages, CTA destinations, pricing from
contracts, contact honeypot/validation, prerender and 404 checks,
internal links) and the performance budget. It does not deploy.

## Licensing

MIT, consistent with the Ottimo split repos. See `LICENSE`.
