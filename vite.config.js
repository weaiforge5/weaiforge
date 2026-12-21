import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// One HTML template (index.html) for every route. scripts/prerender.mjs writes
// a page per entry in src/routes.js, so page files no longer live at the root.
// The manifest lets prerender link each page's CSS chunk before JavaScript runs.
export default defineConfig({
  plugins: [react()],
  build: { manifest: true },
})
