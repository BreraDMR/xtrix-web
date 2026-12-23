// I5: the salon's own GA4 and Meta Pixel on its booking page. Loaded only after the visitor agrees
// (SalonTrackingConsent); the CSP allows these hosts on /booking and /embed only (vercel.json).
// No inline snippets: the stubs are defined here, the providers' scripts come from their hosts.

export interface SalonAnalyticsIds {
  ga4_id?: string | null
  meta_pixel_id?: string | null
}

type Queue = { (...args: unknown[]): void; queue: unknown[]; loaded?: boolean; version?: string; push?: unknown }
type TrackerWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; fbq?: Queue; _fbq?: Queue }

const CHOICE_PREFIX = 'xtrix_tracking:'

export function storedChoice(slug: string): 'yes' | 'no' | null {
  try {
    const value = localStorage.getItem(CHOICE_PREFIX + slug)
    return value === 'yes' || value === 'no' ? value : null
  } catch {
    return null
  }
}

export function storeChoice(slug: string, choice: 'yes' | 'no') {
  try {
    localStorage.setItem(CHOICE_PREFIX + slug, choice)
  } catch {
    // private windows may refuse storage: the banner simply asks again next time
  }
}

function addScript(src: string) {
  if (document.querySelector(`script[src="${src}"]`)) return
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

export function loadTrackers(ids: SalonAnalyticsIds) {
  const w = window as TrackerWindow
  if (ids.ga4_id && !w.gtag) {
    w.dataLayer = w.dataLayer ?? []
    // gtag.js reads the arguments objects pushed here
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments)
    }
    w.gtag('js', new Date())
    w.gtag('config', ids.ga4_id)
    addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ids.ga4_id)}`)
  }
  if (ids.meta_pixel_id && !w.fbq) {
    const fbq = function fbq() {
      // eslint-disable-next-line prefer-rest-params
      fbq.queue.push(arguments)
    } as unknown as Queue
    fbq.queue = []
    fbq.loaded = true
    fbq.version = '2.0'
    fbq.push = fbq
    w.fbq = fbq
    w._fbq = fbq
    fbq('init', ids.meta_pixel_id)
    fbq('track', 'PageView')
    addScript('https://connect.facebook.net/en_US/fbevents.js')
  }
}

// a finished online booking; nothing happens when the visitor declined or the salon tracks nothing
export function trackBooking() {
  const w = window as TrackerWindow
  w.gtag?.('event', 'generate_lead')
  w.fbq?.('track', 'Lead')
}
