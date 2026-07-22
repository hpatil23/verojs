# @verojs/chart-bar

`<vero-bar-chart>` -- a responsive, themeable D3+SVG bar chart Web Component.

```bash
npm install @verojs/chart-bar
```

```html
<script type="module">
  import '@verojs/chart-bar';
</script>

<vero-bar-chart id="chart" chart-title="Monthly signups"></vero-bar-chart>
<script type="module">
  document.getElementById('chart').data = [
    { label: 'Jan', value: 420 },
    { label: 'Feb', value: 512 },
  ];
</script>
```

See the [root README](https://github.com/hpatil23/verojs#readme) for theming and full usage.
