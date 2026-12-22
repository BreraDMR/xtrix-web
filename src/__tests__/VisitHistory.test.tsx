import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import VisitHistory from '../components/visits/VisitHistory'
import { useLocaleStore } from '../store/localeStore'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn() } }))

const BUSINESS = { id: 1, name: 'Alpha Salon', business_type: 'salon', currency: 'EUR', timezone: 'Europe/Prague' }

const HISTORY = [
  { at: '2026-10-21T09:00:00Z', source: 'client', action: 'visit.rescheduled', actor_name: null, actor_role: null, changes: null, via: null },
  {
    at: '2026-10-20T12:00:00Z', source: 'staff', action: 'visit.moved', actor_name: 'Olga Owner', actor_role: 'business_owner',
    changes: { date_start: { old: '2026-10-25T08:00:00', new: '2026-10-25T10:00:00' } }, via: null,
  },
  { at: '2026-10-20T10:00:00Z', source: 'client', action: 'visit.created', actor_name: null, actor_role: null, changes: null, via: 'online' },
]

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  useLocaleStore.setState({ locale: 'ru' })
})

describe('visit history', () => {
  it('opens on demand and says who changed the visit, when and from where', async () => {
    signIn({ id: 7, role: 'business_owner', full_name: 'Olga Owner' })
    vi.mocked(api.get).mockImplementation(routes({ '/businesses/me': BUSINESS, '/businesses/me/audit/visits/11': HISTORY }))
    renderWithProviders(<VisitHistory visitId={11} />)

    const toggle = screen.getByRole('button', { name: 'История изменений' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(vi.mocked(api.get).mock.calls.some(([url]) => String(url).includes('/audit/visits'))).toBe(false)
    await userEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    const steps = await screen.findAllByRole('listitem')
    expect(steps).toHaveLength(3)
    expect(within(steps[0]).getByText('Визит перенесён клиентом')).toBeInTheDocument()
    expect(within(steps[0]).getByText('Клиент, по ссылке записи')).toBeInTheDocument()
    expect(within(steps[1]).getByText('Olga Owner · Владелец бизнеса')).toBeInTheDocument()
    expect(within(steps[1]).getByText(/Начало:/)).toBeInTheDocument()
    expect(within(steps[2]).getByText('Клиент, онлайн-запись')).toBeInTheDocument()
    // times in the salon's zone: 12:00Z is 14:00 in Prague in October
    expect(within(steps[1]).getByText(/14:00/)).toBeInTheDocument()
  })

  it('is not offered to staff who cannot read the journal', () => {
    signIn({ id: 9, role: 'specialist', employer_id: 7 })
    vi.mocked(api.get).mockImplementation(routes({ '/businesses/me': BUSINESS }))
    renderWithProviders(<VisitHistory visitId={11} />)
    expect(screen.queryByRole('button', { name: 'История изменений' })).not.toBeInTheDocument()
  })
})
