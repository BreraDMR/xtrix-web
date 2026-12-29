import { useState, useEffect, useRef, useContext } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from '../../hooks/useTranslation'
import { useAuthStore } from '../../store/authStore'
import { useLocaleStore } from '../../store/localeStore'
import { translate } from '../../i18n/runtime'
import { PageLocaleContext, SITE_LANGUAGES } from '../../i18n/siteLanguages'
import LanguageSwitcher from '../LanguageSwitcher'
import { useScrolled } from './useMotion'
import { LuMenu, LuX } from 'react-icons/lu'

// anchorsOn: the page that holds the sections of the menu, when this header sits on another one (XT-1221)
export default function PublicHeader({ anchorsOn = '' }: { anchorsOn?: string }) {
  const { t } = useTranslation()
  const { token, user } = useAuthStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const isAuthenticated = !!token && !!user
  const scrolled = useScrolled()
  const pageLocale = useContext(PageLocaleContext)
  const home = SITE_LANGUAGES.find(language => language.locale === pageLocale)?.path ?? '/'
  // XT-1216: the address decides the language; whoever reads another one (saved or the browser's) gets a quiet
  // link to their version. Only in the browser: the ready HTML is the same for everyone.
  const preferred = useLocaleStore(state => state.locale)
  const [hint, setHint] = useState<{ path: string; text: string; lang: string } | null>(null)
  useEffect(() => {
    const own = pageLocale && preferred !== pageLocale ? SITE_LANGUAGES.find(language => language.locale === preferred) : undefined
    setHint(own ? { path: own.path, text: translate('landing.lang_hint', own.locale) ?? own.label, lang: own.locale } : null)
  }, [pageLocale, preferred])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMobileMenuOpen(false); menuButton.current?.focus() }
    }
    if (mobileMenuOpen) document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  const links = [
    { href: '#industries', label: t('landing.nav.industries') },
    { href: '#features', label: t('landing.nav.features') },
    { href: '#assistant', label: t('landing.ai.eyebrow') },
    { href: '#tour', label: t('landing.nav.tour') },
    { href: '#pricing', label: t('landing.nav.pricing') },
    { href: '#faq', label: t('landing.nav.faq') },
  ]
  const accounts = <>{isAuthenticated
    ? <Link to="/app" className="ui-button ui-button-primary" onClick={() => setMobileMenuOpen(false)}>{t('landing.hero.cta_app')}</Link>
    : <>
      <Link to="/login" className="ui-button ui-button-quiet" onClick={() => setMobileMenuOpen(false)}>{t('landing.hero.cta_login')}</Link>
      <Link to="/register" className="ui-button ui-button-primary" onClick={() => setMobileMenuOpen(false)}>{t('landing.hero.cta_start')}</Link>
    </>}
  </>

  return (
    <header data-scrolled={scrolled} className={`sticky top-0 z-30 border-b border-[var(--workspace-hairline)] bg-[color-mix(in_srgb,var(--workspace-panel)_76%,transparent)] backdrop-blur-xl backdrop-saturate-150 transition-shadow duration-300 ${scrolled ? 'shadow-[0_8px_24px_-16px_rgba(91,33,182,.25)]' : ''}`}>
      <span className="lp-progress" aria-hidden="true" />
      {hint && <div className="border-b border-[var(--workspace-line)] px-5 py-1.5 text-center text-[13px]">
        <Link to={hint.path} hrefLang={hint.lang} lang={hint.lang} className="font-medium text-[var(--workspace-accent)] hover:underline">{hint.text}</Link>
      </div>}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <div className="flex min-w-0 items-center gap-10">
          <Link to={home} className="group flex shrink-0 items-center gap-2.5" aria-label="Xtrix">
            <span className="crm-logo h-8 w-8 text-[17px] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105" aria-hidden="true">X</span>
            <span className="text-xl font-semibold tracking-tight">Xtrix</span>
          </Link>
          <nav className="hidden items-center gap-7 text-[13px] text-[var(--workspace-muted)] lg:flex">
            {links.map(link => <a key={link.href} href={anchorsOn + link.href} className="relative py-2 transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:text-[var(--workspace-ink)] hover:after:scale-x-100">{link.label}</a>)}
            <Link to="/visitor/visits" className="py-2 transition-colors hover:text-[var(--workspace-ink)]">{t('landing.nav.clientCabinet')}</Link>
          </nav>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <div className="hidden items-center gap-2 lg:flex">{accounts}</div>
          <button ref={menuButton} type="button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="grid h-10 w-10 place-items-center rounded-md text-[var(--workspace-muted)] hover:bg-[var(--workspace-bg)] lg:hidden"
            aria-expanded={mobileMenuOpen} aria-controls="landing-mobile-navigation" aria-label={t('landing.nav.toggleMenu')}>
            {mobileMenuOpen ? <LuX className="h-5 w-5" aria-hidden="true" /> : <LuMenu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {mobileMenuOpen && <div id="landing-mobile-navigation" className="lp-swap border-t border-[var(--workspace-line)] px-5 py-4 lg:hidden">
        <nav className="grid grid-cols-2 gap-2 text-sm text-[var(--workspace-muted)]">
          {links.map(link => <a key={link.href} href={anchorsOn + link.href} onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[var(--workspace-accent)]">{link.label}</a>)}
          <Link to="/visitor/visits" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[var(--workspace-accent)]">{t('landing.nav.clientCabinet')}</Link>
        </nav>
        <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--workspace-line)] pt-4">{accounts}</div>
      </div>}
    </header>
  )
}
