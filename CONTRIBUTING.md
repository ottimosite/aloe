# Contributing

This repo is the public Ottimo website. The brand in logo, name, title,
metadata and copy is **Ottimo**; the repository name is a codename only
and must never appear user-facing. Keep the site independent of the
authenticated app: no auth, sessions or cookies here — sign-in is a
hard-coded https link from `src/content/site.ts`.

## Rules that keep the site honest

- Public copy is Bard-approved wording, implemented verbatim. CTAs go to
  the current app's `/start`; pricing facts come from
  `@ottimo/contracts`, never hard-coded.
- Experience is planned, never claimed as measured. Illustrative/sample
  material is labelled as such on the card itself.
- Every route is prerendered to static HTML (no flash on load, real
  404s). New routes need an entry in `src/content/routes.ts` so the
  prerenderer, sitemap and client metadata stay in step.
- Security headers in `netlify.toml` and staging `noindex` are
  Paladin non-negotiables; do not weaken them without Paladin review.
- No secrets, no personal email addresses, no internal strategy
  references in repo or site.

## Working with the shared packages

`package.json` points at the sibling split repos:

- `@ottimo/components` → `../ottimo-split/components`
- `@ottimo/contracts` → `../ottimo-split/contracts`
- `@ottimo/engine` → `../ottimo-split/engine` (imported through `./core`)

Build them in dependency order (contracts, engine, components) before
installing here. A shared package rebuild may be needed when its
published `dist/` output changes. Keep the browser bundle on
`@ottimo/engine/core`, not the Playwright-based browser entry.

## Checks

```bash
npm install
npm run lint
npm run typecheck
npm run build
npm run test:e2e
npm run test:performance
```

A clean clone build without the sibling checkouts:

```bash
npm ci
NETLIFY=true OTTIMO_SPLIT_DIR=/tmp/ottimo-split npm run build
```

## License

MIT. See `LICENSE`.
