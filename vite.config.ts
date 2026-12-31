import { defineConfig } from 'vitest/config';

// Relative base so the build works under https://<user>.github.io/<repo>/
export default defineConfig({
  base: './',
  test: { environment: 'happy-dom', include: ['test/**/*.test.ts'] },
});
