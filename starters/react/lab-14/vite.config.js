import react from '@vitejs/plugin-react'
import { msw } from 'msw/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // msw/vite віддає скрипт навчального сервера /mockServiceWorker.js у
  // npm run dev і npm run example і кладе його в dist/ під час збірки.
  // 'worker-only': плагін лише віддає скрипт, а запускає сервер
  // server/browser.js.
  plugins: [react(), msw({ mode: 'worker-only' })],
  test: {
    environment: 'jsdom',
    setupFiles: './tests/setup.js',
  },
})
