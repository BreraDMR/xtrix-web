import { useContext, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { IconType } from 'react-icons'
import {
  LuActivity, LuBrain, LuBriefcase, LuCamera, LuCar, LuDumbbell, LuGraduationCap, LuPawPrint, LuPenTool,
  LuChevronRight, LuScissors, LuStethoscope, LuWrench,
} from 'react-icons/lu'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import { PageLocaleContext } from '../../i18n/siteLanguages'
import { INDUSTRY_LOCALE, INDUSTRY_PAGES } from '../../marketing/industryPages'

type Tone = 'purple' | 'pink' | 'blue' | 'green' | 'amber'

// every field that works by appointment, each with a fictional booking from its own day
const industries: { key: string; icon: IconType; tone: Tone }[] = [
  { key: 'beauty', icon: LuScissors, tone: 'pink' },
  { key: 'clinic', icon: LuStethoscope, tone: 'blue' },
  { key: 'auto', icon: LuCar, tone: 'amber' },
  { key: 'physio', icon: LuActivity, tone: 'green' },
  { key: 'therapy', icon: LuBrain, tone: 'purple' },
  { key: 'tattoo', icon: LuPenTool, tone: 'pink' },
  { key: 'vet', icon: LuPawPrint, tone: 'green' },
  { key: 'trainer', icon: LuDumbbell, tone: 'amber' },
  { key: 'tutor', icon: LuGraduationCap, tone: 'blue' },
  { key: 'photo', icon: LuCamera, tone: 'purple' },
  { key: 'repair', icon: LuWrench, tone: 'amber' },
  { key: 'advisor', icon: LuBriefcase, tone: 'blue' },
]

export default function Industries() {
  const { t } = useTranslation()
  const key = (name: string) => `landing.industries.${name}` as TranslationKey
  // the pages of single fields are Czech (XT-1221): only the Czech home links to them
  const pages = useContext(PageLocaleContext) === INDUSTRY_LOCALE ? INDUSTRY_PAGES : []

  return (
    <section id="industries" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="mx-auto max-w-3xl text-center">
          <p className="lp-eyebrow lp-gradient-text">{t('landing.industries.eyebrow')}</p>
          <h2 className="lp-section-title mt-3">{t('landing.industries.title')}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-[var(--workspace-muted)]">{t('landing.industries.subtitle')}</p>
        </div>

        <ul className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {industries.map(({ key: name, icon: Icon, tone }, index) => {
            const page = pages.find(industry => industry.field === name)
            return <li key={name} data-reveal style={{ '--d': index % 4 } as CSSProperties} className="lp-card flex flex-col p-6">
              <span className="lp-icon" aria-hidden="true"><Icon /></span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{t(key(`${name}_title`))}</h3>
              <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-[var(--workspace-muted)]">{t(key(`${name}_desc`))}</p>
              <p className={`lp-ev lp-ev-${tone} mt-5 text-[12px] font-medium leading-snug`}>
                <span className="sr-only">{t('landing.preview.sampleNotice')}: </span>
                <b className="!whitespace-normal">{t(key(`${name}_example`))}</b>
              </p>
              {page && <Link to={page.path} className="mt-4 inline-flex items-center text-[14px] font-medium text-[var(--workspace-accent)] hover:underline">
                {page.h1}<LuChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>}
            </li>
          })}
        </ul>

        <div data-reveal className="mt-14 text-center">
          <h3 className="text-lg font-semibold tracking-tight">{t('landing.industries.more_title')}</h3>
          <ul className="mx-auto mt-5 flex max-w-4xl flex-wrap justify-center gap-2">
            {t('landing.industries.more').split(' · ').map(kind => (
              <li key={kind} className="rounded-full bg-[var(--workspace-panel)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--workspace-muted)] ring-1 ring-[var(--workspace-line)] transition-colors hover:text-[var(--workspace-ink)] hover:ring-[var(--x-lavender-border)]">{kind}</li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-[var(--workspace-ink)]">
            {t('landing.industries.missing')}{' '}
            <a href="#pricing" className="font-medium text-[var(--workspace-accent)] hover:underline">{t('landing.industries.pricing_link')}</a>
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-[var(--workspace-subtle)]">{t('landing.industries.note')}</p>
        </div>
      </div>
    </section>
  )
}
