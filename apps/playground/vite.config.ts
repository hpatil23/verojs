import { defineConfig } from 'vite';

// When built for GitHub Pages (see .github/workflows/pages.yml) the site is
// served from https://<user>.github.io/verojs/, so the base path must match
// the repo name. Locally (`npm run dev` / plain `vite build`) it stays "/".
const base = process.env.VITE_BASE_PATH ?? '/';

export default defineConfig({
  base,
  build: {
    outDir: 'dist',
  },
});
