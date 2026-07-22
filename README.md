# verojs

Open-source, framework-agnostic **Web Components** for KPI boxes, charts,
and live theming -- drop them into plain HTML, React, Vue, Angular, or
anywhere else, no build step required.

- 🧩 **Framework-agnostic** -- standard Custom Elements + Shadow DOM
- 📊 **D3 + SVG rendering** -- full control, no hidden charting-engine dependency
- 🎨 **Live theming** -- `<vero-settings-panel>` edits a shared theme and every
  component updates instantly via CSS custom properties
- 📦 **Independently versioned packages** under the `@verojs` npm scope
- 🆓 **Zero external dependencies to develop against** -- everything runs in a
  plain browser, no BI tenant or paid account needed

## Packages

| Package | Element | Description |
| --- | --- | --- |
| [`@verojs/core`](packages/core) | -- | Shared `ThemeController`, D3 helpers, base `ThemedElement` class |
| [`@verojs/kpi-box`](packages/kpi-box) | `<vero-kpi-box>` | Themeable KPI / big-number card with trend indicator |
| [`@verojs/chart-bar`](packages/chart-bar) | `<vero-bar-chart>` | Responsive D3+SVG bar chart |
| [`@verojs/settings-panel`](packages/settings-panel) | `<vero-settings-panel>` | Interactive live theme editor |

## Quick start

```bash
npm install @verojs/core @verojs/kpi-box @verojs/chart-bar @verojs/settings-panel
```

```html
<script type="module">
  import { themeController } from '@verojs/core';
  import '@verojs/kpi-box';
  import '@verojs/chart-bar';
  import '@verojs/settings-panel';

  themeController.attach(document.documentElement);
</script>

<vero-kpi-box value="128400" label="Monthly revenue" unit="$" delta="0.042"></vero-kpi-box>
<vero-bar-chart id="chart"></vero-bar-chart>
<vero-settings-panel></vero-settings-panel>

<script type="module">
  document.getElementById('chart').data = [
    { label: 'Jan', value: 420 },
    { label: 'Feb', value: 512 },
  ];
</script>
```

## Live demo

The `apps/playground` app wires all components together and is deployed to
GitHub Pages on every merge to `main` (see `.github/workflows/pages.yml`).

## Development

```bash
npm install
npm run dev     # http://localhost:5173
npm run test           # unit tests (Vitest)
npm run test:components  # component tests (real browser via @web/test-runner + Playwright)
npm run build
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full contributor guide.

## Why this exists

This project intentionally avoids any dependency on a paid/trial BI tenant
(e.g. Qlik Cloud) for day-to-day development -- every package, test, and the
demo playground run entirely in an ordinary browser at zero cost. The
Web Components model also means these components can later be embedded
inside other host applications (including BI extension shells) without any
rewrite.

## License

[MIT](LICENSE)
