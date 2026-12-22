import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { transformWithEsbuild, type Plugin } from 'vite'

// W12: src/i18n/translations.ts stays the one place where words are written (key -> all languages), but the app
// never imports it at run time. `virtual:i18n/<locale>` is that table cut to one language at build time, so the
// first script carries English (the fallback) and the chosen language comes as its own small chunk.
const PREFIX = 'virtual:i18n/'
const LOCALES = ['en', 'ru', 'cs', 'pl', 'de']

type Table = Record<string, Partial<Record<string, string>>>

async function readTable(file: string): Promise<Table> {
  // only `import type` at the top: the compiled file has no imports and can run on its own
  const { code } = await transformWithEsbuild(readFileSync(file, 'utf8'), file, { loader: 'ts', format: 'esm' })
  const dir = mkdtempSync(path.join(tmpdir(), 'xtrix-i18n-'))
  try {
    const out = path.join(dir, 'translations.mjs')
    writeFileSync(out, code)
    return (await import(pathToFileURL(out).href)).default as Table
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

export function i18nLocales(): Plugin {
  let file = ''
  let table: Promise<Table> | null = null
  return {
    name: 'xtrix-i18n-locales',
    configResolved(config) {
      file = path.resolve(config.root, 'src/i18n/translations.ts')
    },
    resolveId(id) {
      return id.startsWith(PREFIX) && LOCALES.includes(id.slice(PREFIX.length)) ? `\0${id}` : null
    },
    async load(id) {
      if (!id.startsWith(`\0${PREFIX}`)) return null
      const locale = id.slice(PREFIX.length + 1)
      this.addWatchFile(file)
      table ??= readTable(file)
      const words: Record<string, string> = {}
      for (const [key, byLocale] of Object.entries(await table)) {
        const text = byLocale[locale]
        if (text) words[key] = text
      }
      return `export default ${JSON.stringify(words)}`
    },
    watchChange(id) {
      if (path.resolve(id) === file) table = null
    },
    handleHotUpdate({ file: changed, server }) {
      if (path.resolve(changed) !== file) return
      table = null
      for (const locale of LOCALES) {
        const mod = server.moduleGraph.getModuleById(`\0${PREFIX}${locale}`)
        if (mod) server.moduleGraph.invalidateModule(mod)
      }
    },
  }
}
