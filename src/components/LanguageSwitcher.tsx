import { useContext, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLocaleStore } from '../store/localeStore'
import { PageLocaleContext, SITE_LANGUAGES } from '../i18n/siteLanguages'
import { LuChevronDown, LuGlobe } from 'react-icons/lu'
import { useTranslation } from '../hooks/useTranslation'

export default function LanguageSwitcher() {
  const { locale: saved, setLocale } = useLocaleStore()
  const pageLocale = useContext(PageLocaleContext)
  const locale = pageLocale ?? saved
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const menuId = useId()
  const toggle = useRef<HTMLButtonElement>(null)

  // on the public site each language is an address (XT-1216): a plain link, in the HTML even while the menu is
  // closed, so a bot finds the other versions; pl and de wait for a native read there
  const site = pageLocale !== null
  const languages = site
    ? SITE_LANGUAGES.map(({ locale: code, label, path }) => ({ code, label, path }))
    : [
      { code: 'cs' as const, label: 'CZ' },
      { code: 'pl' as const, label: 'PL' },
      { code: 'de' as const, label: 'DE' },
      { code: 'ru' as const, label: 'RU' },
      { code: 'en' as const, label: 'EN' },
    ]

  const currentLanguage = languages.find(lang => lang.code === locale) || languages[0]

  return (
    <div className="relative" onKeyDown={event => {
      if (event.key === 'Escape' && isOpen) {
        event.preventDefault()
        event.stopPropagation()
        setIsOpen(false)
        toggle.current?.focus()
      }
    }}>
      <button
        type="button"
        ref={toggle}
        aria-expanded={isOpen}
        aria-controls={menuId}
        // starts with the code that is on the button, so voice control still finds it by "EN"
        aria-label={`${currentLanguage.label}, ${t('settings.language')}`}
        onClick={() => setIsOpen(!isOpen)}
        className="ui-button ui-button-secondary !min-h-9 !gap-1.5 !px-3 !py-1.5 !text-xs"
      >
        <LuGlobe aria-hidden="true" className="!h-3.5 !w-3.5 text-[var(--workspace-muted)]" />
        <span>{currentLanguage.label}</span>
        <LuChevronDown aria-hidden="true" className={`!h-3.5 !w-3.5 text-[var(--workspace-muted)] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <div
          className="fixed inset-0 z-10"
          onClick={() => setIsOpen(false)}
        />
      )}
      {(isOpen || site) && (
        <div id={menuId} hidden={!isOpen} className="absolute right-0 top-full z-20 mt-2 w-32 rounded-2xl border border-[var(--workspace-card-border)] bg-[color-mix(in_srgb,var(--workspace-panel)_90%,transparent)] p-1.5 shadow-lg backdrop-blur-xl">
          {languages.map((lang) => {
            const className = `block w-full rounded-xl px-3 py-2 text-left text-[13px] font-medium hover:bg-[var(--workspace-hover)] ${
              locale === lang.code
                ? 'bg-[var(--workspace-accent-soft)] text-[var(--workspace-accent)]'
                : 'text-[var(--workspace-ink)]'
            }`
            // a choice made here is kept for the cabinet too, as before
            const choose = () => {
              setLocale(lang.code)
              setIsOpen(false)
            }
            return 'path' in lang
              ? <Link key={lang.code} to={lang.path} hrefLang={lang.code} lang={lang.code} aria-current={locale === lang.code ? 'page' : undefined} onClick={choose} className={className}>{lang.label}</Link>
              : <button key={lang.code} type="button" onClick={choose} className={className}>{lang.label}</button>
          })}
        </div>
      )}
    </div>
  )
}

