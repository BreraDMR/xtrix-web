/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string
  readonly VITE_VERCEL_GIT_COMMIT_SHA?: string
}

// one language of src/i18n/translations.ts, cut at build time (plugins/i18nLocales.ts)
declare module 'virtual:i18n/*' {
  const words: Record<string, string>
  export default words
}
