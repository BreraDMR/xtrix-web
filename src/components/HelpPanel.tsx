import { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from '../hooks/useTranslation'
import SidePanel from '../ui/SidePanel'
import Input from '../ui/Input'
import HelpWriteToUs from './HelpWriteToUs'
import { HELP_TOPICS, normalizeForSearch, topicFor } from '../help/topics'

// Help inside the CRM (W6): the answer for the screen it was opened from first, the rest folded, one search over all.
export default function HelpPanel({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const [query, setQuery] = useState('')
  const current = topicFor(pathname)
  const needle = normalizeForSearch(query.trim())

  const found = useMemo(() => HELP_TOPICS
    .map(topic => ({ topic, title: t(topic.title), body: t(topic.body) }))
    .filter(({ title, body }) => !needle || normalizeForSearch(`${title} ${body}`).includes(needle)),
  // t changes with the language
  [needle, t])
  const here = !needle ? found.find(({ topic }) => topic === current) : undefined
  const rest = found.filter(entry => entry !== here)

  return (
    <SidePanel title={t('help.title')} onClose={onClose} fallbackFocusId="help-search">
      <div className="space-y-4 p-6">
        <Input id="help-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)}
          aria-label={t('help.search')} placeholder={t('help.search')} />
        {here && (
          <section aria-label={t('help.onThisPage')} className="rounded-xl bg-[var(--workspace-accent-soft)] p-4">
            <p className="eyebrow">{t('help.onThisPage')}</p>
            <h3 className="mt-1 font-semibold">{here.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-[var(--workspace-ink)]">{here.body}</p>
          </section>
        )}
        {found.length === 0 ? (
          <p role="status" className="text-sm text-[var(--workspace-muted)]">{t('help.nothingFound')}</p>
        ) : (
          <ul className="divide-y divide-[var(--workspace-line)]">
            {rest.map(({ topic, title, body }) => (
              <li key={topic.path}>
                <details open={Boolean(needle)} className="group py-2">
                  <summary className="cursor-pointer list-none py-1 font-medium marker:hidden">{title}</summary>
                  <p className="pb-1 text-sm leading-relaxed text-[var(--workspace-muted)]">{body}</p>
                </details>
              </li>
            ))}
          </ul>
        )}
        <HelpWriteToUs screen={pathname} />
      </div>
    </SidePanel>
  )
}
