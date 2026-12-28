import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'

import App from '../App'
import api from '../api/client'
import { renderWithProviders, resetStores, routes } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

// XT-1227: an SMS has no room for /manage#token=..., so it carries /m#<token>
const TOKEN = 'aB3_dE-6gH9jK2mN'
const booking = {
  booking_id: 91, business_name: 'Studio Linia', business_address: null, business_phone: null, service_name: 'Haircut',
  staff_name: 'Eva', status: 'planned', start: '2030-01-20T09:00:00Z', end: '2030-01-20T10:00:00Z', timezone: 'Europe/Prague',
  confirmed_at: null, price: null, currency: 'CZK', token_expires_at: '2030-01-20T09:00:00Z',
}

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  sessionStorage.clear()
  vi.mocked(api.get).mockImplementation(routes({ '/public/booking-management': booking }))
})

it('opens the booking from the short link in an SMS', async () => {
  window.history.replaceState(null, '', `/m#${TOKEN}`)
  renderWithProviders(<App />, { router: false })

  await waitFor(() => expect(api.get).toHaveBeenCalledWith('/public/booking-management',
    expect.objectContaining({ headers: { 'X-Booking-Token': TOKEN } })), { timeout: 3000 })
  expect(await screen.findByText('Studio Linia')).toBeInTheDocument()
  expect(document.querySelector('.public-page')).not.toBeNull()
  // the token leaves the address bar at once and never gets into an address the api or its logs see
  expect(window.location.pathname + window.location.search + window.location.hash).toBe('/m')
  for (const [url, config] of vi.mocked(api.get).mock.calls) {
    expect(url + JSON.stringify(config?.params ?? {})).not.toContain(TOKEN)
  }
})

type Condition = { type: string; value?: string }
type Rule = { source: string; has?: Condition[]; missing?: Condition[]; headers?: { key: string; value: string }[]; destination?: string }

it.each(['xtrix.cz', 'www.xtrix.cz', 'xtrix-web-staging.vercel.app'])('serves /m like /manage on %s', (host) => {
  const root = resolve(__dirname, '..', '..')
  const vercel = JSON.parse(readFileSync(resolve(root, 'vercel.json'), 'utf8')) as { headers: Rule[]; rewrites: Rule[] }
  const applies = (path: string) => (rule: Rule) => new RegExp(`^${rule.source}$`).test(path)
    && (rule.has ?? []).every((c) => c.type !== 'host' || c.value === host)
    && !(rule.missing ?? []).some((c) => c.type === 'host' && c.value === host)
  const headers = (path: string) => vercel.headers.filter(applies(path)).flatMap((rule) => rule.headers ?? [])
  expect(vercel.rewrites.find(applies('/m'))?.destination).toBe('/index.html')
  expect(headers('/m')).toEqual(headers('/manage'))
  for (const key of ['Referrer-Policy', 'Content-Security-Policy', 'X-Robots-Tag', 'X-Frame-Options']) {
    expect(headers('/m').map((header) => header.key)).toContain(key)
  }
  // "$" - otherwise the rule would close every address that starts with /m
  expect(readFileSync(resolve(root, 'public/robots-open.txt'), 'utf8')).toMatch(/^Disallow: \/m\$$/m)
})
