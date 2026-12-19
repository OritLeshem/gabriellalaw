import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/* GitHub Pages has no server-side routing: it looks for a file matching the
 * address and serves 404.html when there is none. Handing it a copy of
 * index.html means a visitor who opens /press directly, or reloads the page,
 * still boots the app, and the router takes it from there. */
function spaFallback(): Plugin {
  return {
    name: 'spa-fallback-404',
    apply: 'build',
    closeBundle() {
      const dir = resolve(import.meta.dirname, 'dist')
      copyFileSync(resolve(dir, 'index.html'), resolve(dir, '404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  /* GitHub Pages serves this repo under /gabriellalaw/, not at the domain
   * root, so every built asset URL has to carry that prefix. `npm run build`
   * and `npm run preview` both read it from here, so what you preview is
   * what Pages serves. The dev server overrides it back to '/' in the `dev`
   * script, so `npm run dev` still answers on localhost:5173/ as before.
   * If the site moves to its own domain, this becomes '/'. */
  base: '/gabriellalaw/',
  plugins: [react(), spaFallback()],
})
