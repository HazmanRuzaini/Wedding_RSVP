import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    environmentOptions: { jsdom: { url: 'http://localhost/' } },
    include: ['src/**/*.ui.test.tsx'],
    pool: 'threads',
    maxWorkers: 1,
    restoreMocks: true,
  },
});
