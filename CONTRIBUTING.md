# Contributing to verojs

Thanks for your interest in contributing! This is a monorepo (npm workspaces)
containing several independently-versioned packages.

## Project layout

```
packages/
  core/             @verojs/core            shared theming + D3 helpers + base class
  kpi-box/          @verojs/kpi-box         <vero-kpi-box>
  chart-bar/        @verojs/chart-bar       <vero-bar-chart>
  settings-panel/   @verojs/settings-panel  <vero-settings-panel>
apps/
  playground/       verojs-playground       local demo app (also deployed to GitHub Pages)
```

## Getting started

```bash
npm install
npm run dev        # starts the playground demo at http://localhost:5173
```

No Qlik/BI tenant, paid account, or external service is required to develop
or test anything in this repo -- everything runs in a plain browser.

## Development workflow

1. Fork/branch, make your change inside the relevant `packages/*` (or add a
   new package following the existing structure).
2. If your change affects the demo, wire it up in `apps/playground/src/main.ts`.
3. Add/update tests:
   - Pure logic (formatters, scales, `ThemeController`) -> Vitest, file name `*.test.ts`.
   - Component behavior/rendering -> `@web/test-runner`, file name `*.spec.ts`.
4. Run the full check suite locally:
   ```bash
   npm run lint
   npm run typecheck
   npm run test
   npm run test:components
   npm run build
   ```
5. If you changed a published package under `packages/*`, add a changeset:
   ```bash
   npx changeset
   ```
   Pick the appropriate semver bump (patch/minor/major) and describe the
   change -- this drives the automated changelog and npm release.
6. Open a PR. CI runs lint/typecheck/tests/build on every PR.

## Adding a new component

- Follow the existing package structure (`package.json`, `tsconfig.json`,
  `vite.config.ts`, `src/index.ts`).
- Extend `ThemedElement` from `@verojs/core` so your component automatically
  reacts to `<vero-settings-panel>` theme changes.
- Style with `var(--vero-*, <fallback>)` CSS custom properties rather than
  hardcoded colors/spacing, so it stays themeable.
- Prefix the custom element tag with `vero-` (e.g. `<vero-line-chart>`).

## Releasing (maintainers)

Publishing to npm under the `@verojs` scope requires an npm organization
named `verojs` and an `NPM_TOKEN` repository secret with publish rights --
this is a one-time manual setup step outside of this repo. Once configured,
merges to `main` with pending changesets are handled automatically by
`.github/workflows/release.yml`.
