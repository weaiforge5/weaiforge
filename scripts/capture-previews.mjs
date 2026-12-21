#!/usr/bin/env node
// Capture project previews from the running site, so every screen shown on the
// homepage and work index is the current build, in light and dark mode.
// Drives a local headless Chrome over the DevTools protocol (no dependencies).
//
//   npm run dev                      (or: npm run build && npm run preview)
//   node scripts/capture-previews.mjs [base-url]     default http://localhost:5173
//
// Writes src/assets/work/<slug>-<mode>.webp and src/assets/work/previews.json.
// Re-run after changing a project's interface, then rebuild.
import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const base = (process.argv[2] ?? 'http://localhost:5173').replace(/\/$/, '')
const out = resolve('src/assets/work')

// What to capture for each project: the page and the element that is its screen.
const targets = [
  { slug: 'customer-operations', path: '/work/customer-operations', selector: '.co-workspace' },
]

const chromePaths = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean)
const chrome = chromePaths.find((p) => existsSync(p))
if (!chrome) throw new Error('Chrome not found; set CHROME_PATH')

const port = 9300 + Math.floor(Math.random() * 500)
const profile = mkdtempSync(join(tmpdir(), 'weaiforge-capture-'))
const browser = spawn(chrome, [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--window-size=1600,1000', 'about:blank',
], { stdio: 'ignore' })

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function connect() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()
      const page = list.find((t) => t.type === 'page')
      if (page) return page.webSocketDebuggerUrl
    } catch {}
    await sleep(200)
  }
  throw new Error('Chrome did not start')
}

function client(url) {
  const ws = new WebSocket(url)
  let id = 0
  const pending = new Map()
  const waiters = []
  ws.onmessage = ({ data }) => {
    const msg = JSON.parse(data)
    if (msg.id && pending.has(msg.id)) {
      const { resolve: ok, reject } = pending.get(msg.id)
      pending.delete(msg.id)
      msg.error ? reject(new Error(msg.error.message)) : ok(msg.result)
    } else if (msg.method) {
      for (const w of waiters.filter((w) => w.method === msg.method)) { waiters.splice(waiters.indexOf(w), 1); w.ok(msg.params) }
    }
  }
  const ready = new Promise((ok, fail) => { ws.onopen = ok; ws.onerror = fail })
  return {
    ready,
    send: (method, params = {}) => new Promise((ok, reject) => { pending.set(++id, { resolve: ok, reject }); ws.send(JSON.stringify({ id, method, params })) }),
    once: (method) => new Promise((ok) => waiters.push({ method, ok })),
    close: () => ws.close(),
  }
}

const sizes = {}
try {
  const cdp = client(await connect())
  await cdp.ready
  await cdp.send('Page.enable')
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 1000, deviceScaleFactor: 1, mobile: false })
  await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })

  for (const { slug, path, selector } of targets) {
    for (const mode of ['light', 'dark']) {
      // The inline theme script reads this before first paint.
      const { identifier } = await cdp.send('Page.addScriptToEvaluateOnNewDocument', {
        source: `try { localStorage.setItem('weaiforge-mode', '${mode}'); localStorage.removeItem('weaiforge-theme') } catch (e) {}`,
      })
      const loaded = cdp.once('Page.loadEventFired')
      await cdp.send('Page.navigate', { url: base + path })
      await loaded
      const { result } = await cdp.send('Runtime.evaluate', {
        awaitPromise: true,
        returnByValue: true,
        expression: `(async () => {
          for (let i = 0; i < 100 && !document.querySelector(${JSON.stringify(selector)}); i++) await new Promise(r => setTimeout(r, 100))
          await document.fonts.ready
          await new Promise(r => setTimeout(r, 400))
          const el = document.querySelector(${JSON.stringify(selector)})
          if (!el) return null
          const r = el.getBoundingClientRect()
          return { x: r.left + scrollX, y: r.top + scrollY, width: Math.round(r.width), height: Math.round(r.height), mode: document.documentElement.dataset.mode }
        })()`,
      })
      const box = result.value
      if (!box) throw new Error(`${base}${path}: ${selector} not found`)
      if (box.mode !== mode) throw new Error(`${path}: expected ${mode} mode, page is ${box.mode}`)
      const { data } = await cdp.send('Page.captureScreenshot', {
        format: 'webp', quality: 82, captureBeyondViewport: true,
        clip: { x: box.x, y: box.y, width: box.width, height: box.height, scale: 1 },
      })
      const file = join(out, `${slug}-${mode}.webp`)
      writeFileSync(file, Buffer.from(data, 'base64'))
      sizes[slug] = { width: box.width, height: box.height }
      console.log(`captured ${file} (${box.width}×${box.height}, ${Math.round(data.length * 0.75 / 1024)} KB)`)
      await cdp.send('Page.removeScriptToEvaluateOnNewDocument', { identifier })
    }
  }
  writeFileSync(join(out, 'previews.json'), JSON.stringify(sizes, null, 2) + '\n')
  cdp.close()
} finally {
  browser.kill()
  await sleep(300)
  rmSync(profile, { recursive: true, force: true })
}
