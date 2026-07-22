# @verojs/core

Shared building blocks for the [verojs](https://github.com/hpatil23/verojs) component suite:

- `ThemeController` / `themeController` -- shared live theme store, synced to `--vero-*` CSS custom properties
- `ThemedElement` -- a `LitElement` base class that auto-subscribes to theme changes
- `formatCompactNumber`, `formatPercentDelta`, `trendFromDelta` -- KPI formatting helpers
- `createBandScale`, `createLinearScale` -- thin D3 scale wrappers
- `observeResize` -- ResizeObserver helper for responsive charts

```bash
npm install @verojs/core
```

See the [root README](https://github.com/hpatil23/verojs#readme) for full usage.
