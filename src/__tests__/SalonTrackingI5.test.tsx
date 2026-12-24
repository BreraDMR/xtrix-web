import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SalonTrackingConsent from '../components/public/SalonTrackingConsent'
import { trackBooking } from '../components/public/salonTrackers'
import { renderWithProviders, resetStores } from '../test/render'

// I5: the salon's GA4 / Meta Pixel load only after the visitor agrees, per salon, and never in the CRM
const ids = { ga4_id: 'G-AB12CD34EF', meta_pixel_id: '123456789012345' }
const scripts = () => Array.from(document.querySelectorAll('script')).map(s => s.src).filter(Boolean)

describe('salon trackers on the booking page (I5)', () => {
  beforeEach(() => {
    resetStores()
    localStorage.clear()
    document.querySelectorAll('script').forEach(s => s.remove())
    delete (window as { gtag?: unknown }).gtag
    delete (window as { fbq?: unknown }).fbq
  })
  afterEach(() => localStorage.clear())

  it('loads nothing until the visitor allows it, then both trackers', async () => {
    renderWithProviders(<SalonTrackingConsent slug="anna" analytics={ids} />)
    expect(screen.getByRole('region', { name: 'Cookies' })).toBeInTheDocument()
    expect(scripts()).toEqual([])
    await userEvent.click(screen.getByRole('button', { name: 'Allow' }))
    expect(scripts()).toEqual(expect.arrayContaining([
      'https://www.googletagmanager.com/gtag/js?id=G-AB12CD34EF',
      'https://connect.facebook.net/en_US/fbevents.js',
    ]))
    expect(screen.queryByRole('region', { name: 'Cookies' })).not.toBeInTheDocument()
    expect(localStorage.getItem('xtrix_tracking:anna')).toBe('yes')
  })

  it('declining keeps the page clean and is remembered for this salon', async () => {
    const { unmount } = renderWithProviders(<SalonTrackingConsent slug="anna" analytics={ids} />)
    await userEvent.click(screen.getByRole('button', { name: 'Decline' }))
    expect(scripts()).toEqual([])
    unmount()
    renderWithProviders(<SalonTrackingConsent slug="anna" analytics={ids} />)
    expect(screen.queryByRole('region', { name: 'Cookies' })).not.toBeInTheDocument()
    trackBooking()   // no trackers loaded: nothing happens, nothing throws
    expect(scripts()).toEqual([])
  })

  it('shows nothing when the salon tracks nothing', () => {
    renderWithProviders(<SalonTrackingConsent slug="anna" analytics={null} />)
    expect(screen.queryByRole('region', { name: 'Cookies' })).not.toBeInTheDocument()
  })

  it('reports a finished booking to the loaded trackers', async () => {
    renderWithProviders(<SalonTrackingConsent slug="anna" analytics={ids} />)
    await userEvent.click(screen.getByRole('button', { name: 'Allow' }))
    trackBooking()
    const layer = (window as unknown as { dataLayer: unknown[][] }).dataLayer.map(args => Array.from(args as ArrayLike<unknown>))
    expect(layer).toContainEqual(['event', 'generate_lead'])
    const queue = (window as unknown as { fbq: { queue: unknown[][] } }).fbq.queue.map(args => Array.from(args as ArrayLike<unknown>))
    expect(queue).toContainEqual(['track', 'Lead'])
  })
})
