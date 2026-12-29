// After `vite build`: saves the home page in each site language (/, /en, /ru - XT-1216) and /privacy as ready HTML (XT-1215). Bots that do not run JavaScript get
// the words, prices and head tags; every other address gets dist/app.html, the empty app shell (vercel.json).
// Prices come from the API now; if it does not answer, the build goes on and the page shows none.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { loadEnv } from 'vite'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')
const ssr = resolve(root, 'dist-ssr')
const api = (process.env.VITE_API_URL || loadEnv(process.env.MODE || 'production', root, '').VITE_API_URL || '').replace(/\/+$/, '')

async function offers() {
  try {
    const response = await fetch(`${api}/offers`, { signal: AbortSignal.timeout(20_000), headers: { Accept: 'application/json' } })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const catalog = await response.json()
    if (!Array.isArray(catalog?.offers)) throw new Error('no offers in the answer')
    return catalog
  } catch (error) {
    console.warn(`prerender: prices left out, ${api}/offers did not answer (${error.message})`)
    return null
  }
}

const { PRERENDERED, fillShell, loadSiteWords, renderPage } = await import(resolve(ssr, 'render.js'))
await loadSiteWords()
const shell = readFileSync(resolve(dist, 'index.html'), 'utf8')
writeFileSync(resolve(dist, 'app.html'), shell)
const catalog = await offers()
// react-router's links warn about useLayoutEffect on the server; nothing else should be printed
const error = console.error
console.error = (...args) => { if (!String(args[0]).includes('useLayoutEffect does nothing on the server')) error(...args) }
for (const path of Object.keys(PRERENDERED)) {
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`
  writeFileSync(resolve(dist, file), fillShell(shell, path, renderPage(path, catalog)))
  console.log(`prerender: ${path} -> dist/${file}`)
}
console.error = error
rmSync(ssr, { recursive: true, force: true })
