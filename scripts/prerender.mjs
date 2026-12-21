#!/usr/bin/env node
// Write one HTML file per route in src/routes.js, so crawlers, link previews
// and slow connections get real content before JavaScript runs. Each page is
// the built index.html with its own <head> block, its rendered markup and a
// link to its CSS chunk. The client still mounts with createRoot, which
// replaces this markup, so behaviour is unchanged. Also writes sitemap.xml.
//
//   node scripts/prerender.mjs     (runs after `vite build`)
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const dist = resolve('dist')
// Inside the project so the bundle can resolve react from node_modules.
const ssrDir = resolve('.prerender-ssr')
const headBlock = /<!-- route-head[\s\S]*?<!-- \/route-head -->/

// CSS and JS a lazily loaded page needs beyond what the entry already loads.
function pageAssets(manifest, source) {
  const entry = Object.values(manifest).find((chunk) => chunk.isEntry)
  const loaded = new Set([...(entry.css ?? []), entry.file])
  const css = new Set()
  const js = new Set()
  const visit = (key) => {
    const chunk = manifest[key]
    if (!chunk || js.has(chunk.file)) return
    if (!loaded.has(chunk.file)) js.add(chunk.file)
    for (const file of chunk.css ?? []) if (!loaded.has(file)) css.add(file)
    for (const next of chunk.imports ?? []) visit(next)
  }
  if (!manifest[source]) throw new Error(`${source} is not in the Vite manifest`)
  visit(source)
  return [
    ...[...css].map((file) => `    <link rel="stylesheet" crossorigin href="/${file}">`),
    ...[...js].map((file) => `    <link rel="modulepreload" crossorigin href="/${file}">`),
  ].join('\n')
}

try {
  await build({
    // 'error': the SSR bundle imports every page statically, which makes Vite
    // warn about the client's dynamic imports. Those warnings don't apply here.
    logLevel: 'error',
    build: { ssr: 'src/entry-server.jsx', outDir: ssrDir, emptyOutDir: true, manifest: false, rollupOptions: { output: { format: 'esm' } } },
  })
  const mod = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)
  const manifest = JSON.parse(readFileSync(join(dist, '.vite', 'manifest.json'), 'utf8'))
  const template = readFileSync(join(dist, 'index.html'), 'utf8')
  if (!headBlock.test(template)) throw new Error('index.html: <!-- route-head --> block not found')
  if (!template.includes('<div id="root"></div>')) throw new Error('index.html: empty #root not found')

  for (const route of mod.routes) {
    globalThis.location = { pathname: route.path, search: '', hash: '' }
    const markup = mod.render(route)
      // The edge CSP has no 'unsafe-inline' for styles; React re-applies these on mount.
      .replace(/\sstyle="[^"]*"/g, '')
    const assets = pageAssets(manifest, mod.pages[route.page].source)
    const html = template
      .replace(headBlock, () => mod.headFor(route).trimStart())
      // After the entry stylesheet, matching the cascade order in dev.
      .replace('</head>', () => (assets ? assets + '\n' : '') + '  </head>')
      .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`)
    const file = mod.fileFor(route.path)
    mkdirSync(dirname(join(dist, file)), { recursive: true })
    writeFileSync(join(dist, file), html)
    console.log(`prerendered ${file} (${markup.length} bytes)`)
  }

  writeFileSync(join(dist, 'sitemap.xml'), mod.sitemap())
  console.log(`wrote sitemap.xml (${mod.routes.length} urls)`)
  // Build metadata only; keep it out of the deployed bucket.
  rmSync(join(dist, '.vite'), { recursive: true, force: true })
} finally {
  delete globalThis.location
  rmSync(ssrDir, { recursive: true, force: true })
}
