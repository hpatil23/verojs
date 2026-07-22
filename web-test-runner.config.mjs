import { playwrightLauncher } from '@web/test-runner-playwright';
import { esbuildPlugin } from '@web/dev-server-esbuild';

export default {
  files: 'packages/*/src/**/*.spec.ts',
  nodeResolve: true,
  browsers: [playwrightLauncher({ product: 'chromium' })],
  plugins: [
    esbuildPlugin({
      ts: true,
      target: 'es2020',
      // Point at the shared base tsconfig so esbuild uses legacy/experimental
      // decorators (matching Lit's decorator output) instead of TC39
      // standard decorators, which Lit's current build doesn't support here.
      tsconfig: 'tsconfig.base.json',
    }),
  ],
  testFramework: {
    config: {
      timeout: 5000,
    },
  },
};
