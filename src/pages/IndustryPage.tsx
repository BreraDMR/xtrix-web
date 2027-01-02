import { useRef, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { LuArrowRight, LuCircleCheck, LuChevronRight } from 'react-icons/lu'
import { useTranslation } from '../hooks/useTranslation'
import { usePageMeta } from '../hooks/usePageMeta'
import { useAuthStore } from '../store/authStore'
import PublicHeader from '../components/marketing/PublicHeader'
import FinalCta from '../components/marketing/FinalCta'
import PublicFooter from '../components/marketing/PublicFooter'
import { useReveal } from '../components/marketing/useMotion'
import { INDUSTRY_COPY, type IndustryPage as Industry } from '../marketing/industryPages'
import '../components/marketing/landing.css'

// A page of the site for one field (XT-1221): its own words, its own day on screen, its own questions.
// Czech only; the header, the footer and the buttons speak Czech through t() inside <SiteLanguage locale="cs">.
export default function IndustryPage({ industry }: { industry: Industry }) {
  const { t } = useTranslation()
  const { token, user } = useAuthStore()
  const isAuthenticated = !!token && !!user
  const page = useRef<HTMLDivElement>(null)
  useReveal(page)
  usePageMeta({ title: industry.title, description: industry.description, path: industry.path })

  return (
    <div ref={page} className="lp min-h-screen bg-[var(--workspace-bg)] text-[var(--workspace-ink)]">
      <PublicHeader anchorsOn="/" />
      <main>
        <section className="lp-hero pb-16 pt-14 sm:pb-24 sm:pt-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <div>
              <p className="lp-eyebrow lp-gradient-text">{industry.eyebrow}</p>
              <h1 className="lp-display lp-ink-gradient mt-5 text-[38px] sm:text-5xl lg:text-[60px]">{industry.h1}</h1>
              <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-[var(--workspace-muted)] sm:text-xl">{industry.lead}</p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                {isAuthenticated ? (
                  <Link to="/app" className="ui-button ui-button-primary min-h-12 px-7 text-[15px]">
                    {t('landing.hero.cta_app')}<LuArrowRight aria-hidden="true" />
                  </Link>
                ) : <>
                  <Link to="/register" className="ui-button ui-button-primary min-h-12 px-7 text-[15px]">
                    {t('landing.hero.cta_start')}<LuArrowRight aria-hidden="true" />
                  </Link>
                  <Link to="/login" className="ui-button ui-button-secondary min-h-12 px-7 text-[15px]">{t('landing.hero.cta_login')}</Link>
                </>}
              </div>
              <p className="mt-5 text-[13px] text-[var(--workspace-muted)]">{t('landing.hero.trial_note')}</p>
            </div>

            {/* the day of this field, not the salon mock-up of the home page */}
            <figure className="lp-card p-5 sm:p-6">
              <figcaption className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold">{industry.day.label}</span>
                <span className="text-[12px] text-[var(--workspace-subtle)]">{t('landing.preview.sampleNotice')}</span>
              </figcaption>
              <ol className="mt-4 divide-y divide-[var(--workspace-line)] overflow-hidden rounded-2xl border border-[var(--workspace-line)]">
                {industry.day.rows.map(row => (
                  <li key={row.time} className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-center gap-3 px-4 py-3 text-sm sm:grid-cols-[3.75rem_minmax(0,1fr)_auto]">
                    <span className="text-xs tabular-nums text-[var(--workspace-muted)]">{row.time}</span>
                    <span className="min-w-0">
                      <span className="block font-medium">{row.service}</span>
                      <span className="block text-xs text-[var(--workspace-muted)]">{row.person}</span>
                    </span>
                    {row.online && <span className="col-start-2 justify-self-start rounded-full bg-[var(--workspace-accent-soft)] px-2.5 py-1 text-xs text-[var(--workspace-accent)] sm:col-start-auto">{INDUSTRY_COPY.online}</span>}
                  </li>
                ))}
              </ol>
            </figure>
          </div>
        </section>

        <section className="border-y border-[var(--workspace-line)] bg-[var(--workspace-panel)] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 data-reveal className="lp-section-title mx-auto max-w-3xl text-center">{INDUSTRY_COPY.pains}</h2>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {industry.pains.map(({ title, text }, index) => (
                <li key={title} data-reveal style={{ '--d': index % 3 } as CSSProperties} className="lp-card flex flex-col p-6">
                  <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--workspace-muted)]">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 data-reveal className="lp-section-title mx-auto max-w-3xl text-center">{INDUSTRY_COPY.screens}</h2>
            <ul className="mt-12 grid gap-6 lg:grid-cols-3">
              {industry.screens.map(({ title, text }, index) => (
                <li key={title} data-reveal style={{ '--d': index } as CSSProperties} className="flex gap-4">
                  <LuCircleCheck aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[var(--workspace-accent)]" />
                  <div>
                    <h3 className="font-semibold tracking-tight">{title}</h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--workspace-muted)]">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-[var(--workspace-line)] bg-[var(--workspace-panel)] py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <h2 data-reveal className="lp-section-title text-center">{INDUSTRY_COPY.faq}</h2>
            {/* answers are open: one short list, readable without JavaScript */}
            <dl className="mt-10 divide-y divide-[var(--workspace-line)]">
              {industry.faq.map(({ q, a }) => (
                <div key={q} className="py-5">
                  <dt className="font-semibold">{q}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-[var(--workspace-muted)]">{a}</dd>
                </div>
              ))}
            </dl>
            {industry.notMedical && <p className="mt-8 text-center text-xs leading-relaxed text-[var(--workspace-subtle)]">{t('landing.industries.note')}</p>}
            <p className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[15px]">
              <a href="/#pricing" className="inline-flex items-center font-medium text-[var(--workspace-accent)] hover:underline">{INDUSTRY_COPY.pricing}<LuChevronRight className="h-4 w-4" aria-hidden="true" /></a>
              <a href="/#industries" className="inline-flex items-center font-medium text-[var(--workspace-accent)] hover:underline">{INDUSTRY_COPY.home}<LuChevronRight className="h-4 w-4" aria-hidden="true" /></a>
            </p>
          </div>
        </section>

        <FinalCta />
      </main>
      <PublicFooter anchorsOn="/" />
    </div>
  )
}
