import api from '../../api/client'

// R20: the steps the booking page reports itself; the booking is counted by the server.
export type FunnelStep = 'opened' | 'service' | 'time'

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'] as const

// the utm_* of the booking link, cut to what the API takes
export function linkUtm(params: URLSearchParams) {
  const utm: Partial<Record<(typeof UTM_KEYS)[number], string>> = {}
  for (const key of UTM_KEYS) {
    const value = (params.get(key) ?? '').trim().slice(0, 100)
    if (value) utm[key] = value
  }
  return utm
}

// A counter only: no id, cookie or storage. A failed count never gets in the guest's way.
export function reportFunnelStep(slug: string, step: FunnelStep, source: string | undefined) {
  Promise.resolve()
    .then(() => api.post(`/public/booking/${encodeURIComponent(slug)}/funnel`, source ? { step, source } : { step }))
    .catch(() => undefined)
}
