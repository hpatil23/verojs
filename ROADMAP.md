# Roadmap

The v1 scope proved the pipeline end-to-end: a monorepo of independently
versioned `@verojs/*` Web Components, a shared live-theming system, tests
(unit + real-browser component tests), CI, and a GitHub Pages demo -- all
without any external BI tenant dependency.

## Near-term (next iteration)

- **More chart types**: `@verojs/chart-line`, `@verojs/chart-area`,
  `@verojs/chart-donut`, `@verojs/chart-combo`. All reuse the scale/format
  helpers in `@verojs/core` and the same `--vero-*` theming contract as
  `@verojs/chart-bar`.
- **More KPI variants**: KPI with an inline sparkline, a comparison KPI
  (current vs. prior period side-by-side), and a `<vero-kpi-grid>` layout
  wrapper for arranging many KPIs responsively.
- **Curated theme presets**: light/dark/corporate presets built on top of
  the `VeroTheme` token system, selectable as a dropdown inside
  `<vero-settings-panel>` (in addition to the existing per-field editing).
- **Persisted theme**: optionally persist `ThemeController` state to
  `localStorage` so a chosen theme survives a page reload in consuming apps.

## Later

- **Framework wrappers**: thin `@verojs/react` / `@verojs/vue` packages if
  adoption demands idiomatic wrappers -- the core stays framework-agnostic
  regardless.
- **Accessibility pass**: ARIA roles/labels for chart data (e.g. an
  accessible data table fallback), keyboard navigation for chart
  interactions.
- **Export**: PNG/SVG export helpers for charts, CSV export for underlying
  data.
- **Qlik embedding (optional stretch goal)**: since every `<vero-*>` element
  is a plain Web Component, they can be dropped into a thin Qlik Sense
  extension shell (nebula.js or the classic Extension API) later if
  Qlik-native distribution is ever wanted -- fully decoupled from this
  repo's core development/testing loop, which intentionally requires no
  Qlik tenant.

## Non-goals (for now)

- Server-side rendering / SSR support.
- A drag-and-drop dashboard builder (out of scope for a component library).
