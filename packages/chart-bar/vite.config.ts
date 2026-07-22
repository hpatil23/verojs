import { defineConfig } from 'vitest/config';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [dts({ include: ['src'] })],
  test: {
    // *.spec.ts files are component tests run by @web/test-runner in a real
    // browser (see /web-test-runner.config.mjs); Vitest only runs *.test.ts.
    include: ['src/**/*.test.ts'],
  },
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rollupOptions: {
      external: [/^lit/, /^d3-/, /^@verojs\//],
    },
    sourcemap: true,
    target: 'es2020',
  },
});
