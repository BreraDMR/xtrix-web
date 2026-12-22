import { useEffect, useState } from 'react'
import { useTranslation } from '../../hooks/useTranslation'
import Button from '../../ui/Button'

// The booking widget (W5): an iframe of /embed/booking/<slug> to paste into the salon's own site.
function embedCode(origin: string, slug: string, title: string): string {
  const escaped = title.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  return `<iframe src="${origin}/embed/booking/${encodeURIComponent(slug)}" title="${escaped}" `
    + 'style="width:100%;min-height:760px;border:0" loading="lazy"></iframe>'
}

export default function BookingEmbedCode({ slug, salonName }: { slug: string; salonName: string }) {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const code = embedCode(window.location.origin, slug, `${salonName} — ${t('business.publicBooking.embedFrameTitle')}`)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setCopyError(false)
    } catch {
      setCopied(false)
      setCopyError(true)
    }
  }

  return (
    <div className="mt-6 border-t border-[var(--workspace-line)] pt-4">
      <h3 className="text-sm font-semibold">{t('business.publicBooking.embedTitle')}</h3>
      <p className="mt-1 text-sm text-[var(--workspace-muted)]">{t('business.publicBooking.embedHint')}</p>
      <label htmlFor="booking-embed-code" className="sr-only">{t('business.publicBooking.embedCode')}</label>
      <textarea
        id="booking-embed-code"
        readOnly
        rows={3}
        value={code}
        onFocus={(event) => event.currentTarget.select()}
        className="ui-input mt-2 w-full resize-none font-mono text-xs"
      />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Button variant="secondary" onClick={() => void copy()}>
          {copied ? t('business.publicBooking.copied') : t('business.publicBooking.embedCopy')}
        </Button>
        <span className="sr-only" aria-live="polite">{copied ? t('business.publicBooking.copied') : ''}</span>
      </div>
      {copyError && <p role="alert" className="mt-2 text-sm text-[var(--tint-red-ink)]">{t('business.publicBooking.copyError')}</p>}
    </div>
  )
}
