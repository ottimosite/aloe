# Contributing

Aloe is a public, content-led verification interface. Keep it small, independent of the authenticated main app, and honest about what the sample demonstrates.

## Working with the shared packages

`package.json` points at the sibling split repos:

- `@ottimo/components` → `../ottimo-split/components`
- `@ottimo/contracts` → `../ottimo-split/contracts`
- `@ottimo/engine` → `../ottimo-split/engine` (imported through `./core`)

If those paths differ, update them before installing. A shared package rebuild may be needed when its published `dist/` output changes.

## Checks

```bash
npm install
npm run build
```

A clean clone build without the sibling checkouts:

```bash
npm ci
NETLIFY=true OTTIMO_SPLIT_DIR=/tmp/ottimo-split npm run build
```

The build runs TypeScript and Vite. Keep the browser bundle using `@ottimo/engine/core` rather than the Playwright-based browser entry point unless the app explicitly adds a browser dependency.

## Sample content

The sample audit is illustrative and labelled as such. Do not present it as a live audit or as a guarantee of outcomes. Keep measured, inferred and unavailable evidence distinct.

## License

MIT. See `LICENSE`.