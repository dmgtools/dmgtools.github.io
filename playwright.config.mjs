import { defineConfig } from '@playwright/test';
// En un equipo sin los navegadores de Playwright: CANAL=chrome npm run test:web
export default defineConfig({
  testDir: 'pruebas',
  testMatch: '*.spec.mjs',
  fullyParallel: true,
  timeout: 15_000,
  forbidOnly: !!process.env.CI,
  reporter: 'line',
  use: { baseURL: 'http://127.0.0.1:4180', channel: process.env.CANAL || undefined },
  webServer: { command: 'node construir.mjs --probador && node pruebas/servidor.mjs probador', url: 'http://127.0.0.1:4180', reuseExistingServer: !process.env.CI },
});
