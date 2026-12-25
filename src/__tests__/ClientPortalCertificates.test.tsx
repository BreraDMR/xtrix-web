import { describe, it, expect, vi, beforeEach } from 'vitest'
import { screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'

import api from '../api/client'
import Portal from '../pages/client/Portal'
import { apiError, renderWithProviders, resetStores, routes } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

const TOKEN = 'portal-session-token'

const base = {
  '/public/client-portal/session': {
    expires_at: '2026-11-20T10:00:00Z', client_name: 'Nora Guest', business_name: 'Portal Salon',
    business_slug: 'portal-salon', language: 'en',
  },
  '/public/client-portal/visits': {
    upcoming: [], past: [], booking_slug: 'portal-salon', booking_enabled: true,
    currency: 'EUR', timezone: 'Europe/Prague',
  },
  '/public/client-portal/loyalty': { points: 0, cashback: 0 },
  '/public/client-portal/questionnaires': { items: [] },
}

const money = {
  id: 1, kind: 'money', status: 'active', role: 'recipient', code_last4: 'K7Q2', offer_name: 'Birthday gift',
  currency: 'EUR', face_value: 100, visits_total: 0, money_balance: 60, visits_remaining: 0,
  recipient_name: 'Nora Guest', issued_at: '2026-10-01T10:00:00Z', expires_at: '2027-10-01T10:00:00Z',
}
const pack = {
  id: 2, kind: 'package', status: 'active', role: 'buyer', code_last4: 'ZZ91', offer_name: 'Five manicures',
  currency: 'EUR', face_value: 0, visits_total: 5, money_balance: 0, visits_remaining: 3,
  recipient_name: 'Mom', issued_at: '2026-10-01T10:00:00Z', expires_at: '2027-10-01T10:00:00Z',
}
const expired = { ...money, id: 3, status: 'expired', money_balance: 0, offer_name: 'Old voucher', code_last4: 'OLD1' }

function renderPortal() {
  return renderWithProviders(
    <MemoryRouter initialEntries={['/client']}>
      <Routes>
        <Route path="/client" element={<Portal />} />
      </Routes>
    </MemoryRouter>,
    { router: false },
  )
}

describe('client portal certificates', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    sessionStorage.clear()
    sessionStorage.setItem('client_portal_token', TOKEN)
  })

  it('lists own certificates and packages with what is left', async () => {
    vi.mocked(api.get).mockImplementation(routes({ ...base,
      '/public/client-portal/certificates': { items: [money, pack, expired] } }))
    renderPortal()

    const section = (await screen.findByRole('heading', { name: 'Certificates and packages' })).closest('section')!
    const scope = within(section)
    expect(await scope.findByText('Birthday gift')).toBeInTheDocument()
    expect(scope.getByText('60.00 € of 100.00 €')).toBeInTheDocument()
    expect(scope.getByText('3 of 5 visits')).toBeInTheDocument()
    expect(scope.getByText('Code ending …K7Q2')).toBeInTheDocument()
    expect(scope.getByText('Bought as a gift for Mom')).toBeInTheDocument()
    expect(scope.getByText('Expired')).toBeInTheDocument()
    expect(api.get).toHaveBeenCalledWith('/public/client-portal/certificates', { headers: { 'X-Portal-Token': TOKEN } })
  })

  it('stays hidden when the client has none or the server does not know the list', async () => {
    vi.mocked(api.get).mockImplementation(routes({ ...base, '/public/client-portal/certificates': { items: [] } }))
    const { unmount } = renderPortal()
    expect(await screen.findByRole('heading', { name: 'Loyalty' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Certificates and packages' })).not.toBeInTheDocument()
    unmount()

    vi.mocked(api.get).mockImplementation(routes(base))
    renderPortal()
    expect(await screen.findByRole('heading', { name: 'Loyalty' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Certificates and packages' })).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('offers a retry when the list fails for another reason', async () => {
    vi.mocked(api.get).mockImplementation((url, config) => url === '/public/client-portal/certificates'
      ? Promise.reject(apiError(503, 'Unavailable')) : routes(base)(url, config))
    renderPortal()
    const section = (await screen.findByRole('heading', { name: 'Certificates and packages' })).closest('section')!
    expect(await within(section).findByRole('button', { name: 'Retry' })).toBeInTheDocument()
  })
})
