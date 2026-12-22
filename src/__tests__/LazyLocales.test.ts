import { describe, it, expect, vi } from 'vitest'

// W12, second step: the words of all five languages were ~500 kB of the first script. English stays in it as the
// fallback, the chosen language loads before the first screen, the others only when someone switches.
const loaded = new Set<string>()
vi.mock('../i18n/translations', async (original) => { loaded.add('translations'); return original() })

describe('languages on demand', () => {
  it('opens the app without the table of all languages', async () => {
    await import('../App')
    await import('../hooks/useTranslation')
    await import('../api/errors')
    expect([...loaded]).toEqual([])
  })

  it('has English at once and another language after it is loaded', async () => {
    vi.resetModules()
    const { translate, loadLocale, isLocaleLoaded } = await import('../i18n/runtime')
    expect(isLocaleLoaded('de')).toBe(false)
    expect(translate('nav.business', 'de')).toBe('Business')
    await loadLocale('de')
    expect(isLocaleLoaded('de')).toBe(true)
    expect(translate('nav.business', 'de')).toBe('Geschäft')
    // a key German doesn't have falls back to English, an unknown one to nothing
    expect(translate('no.such.key' as never, 'de')).toBeUndefined()
  })

  it('switches the language once its words are there', async () => {
    vi.resetModules()
    const { useLocaleStore } = await import('../store/localeStore')
    const { translate } = await import('../i18n/runtime')
    useLocaleStore.getState().setLocale('pl')
    await vi.waitFor(() => expect(useLocaleStore.getState().locale).toBe('pl'))
    expect(translate('nav.business', 'pl')).toBe('Biznes')
    expect(localStorage.getItem('app_locale')).toBe('pl')
  })

  it('remembers the choice at once, a page opened before the words arrive is already in it', async () => {
    vi.resetModules()
    localStorage.setItem('app_locale', 'en')
    const { useLocaleStore } = await import('../store/localeStore')
    useLocaleStore.getState().setLocale('cs')
    expect(localStorage.getItem('app_locale')).toBe('cs')
    expect(useLocaleStore.getState().locale).toBe('en')
    await vi.waitFor(() => expect(useLocaleStore.getState().locale).toBe('cs'))
  })
})
