import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import api from '../api/client'
import Visits from '../pages/Visits'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn() } }))

const visit = { id: 1, client_id: 3, client_name: 'Jana', specialist_id: 7, date_start: '2026-10-18T10:00:00Z',
  status: 'planned', price: 20 }

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 7, role: 'business_owner' })
  vi.mocked(api.get).mockImplementation(((url: string, config: unknown) => url === '/visits/'
    ? Promise.resolve({ data: { items: [visit], total: 1, page: 1, per_page: 20, pages: 1 } })
    : routes({ '/businesses/me': { currency: 'EUR', timezone: 'America/New_York' } })(url, config as never)) as typeof api.get)
})

describe('visits in the salon time zone (R3)', () => {
  it('shows the time as the calendar does, in the salon zone', async () => {
    renderWithProviders(<Visits />)
    const time = await screen.findByText(/^6:00/)
    expect(time.closest('time')).toHaveAttribute('dateTime', visit.date_start)
  })

  it('takes the date filter as days of the salon', async () => {
    renderWithProviders(<Visits />)
    await screen.findByText(/^6:00/)
    await userEvent.type(screen.getByLabelText(/from/i), '2026-10-18')
    await waitFor(() => expect(api.get).toHaveBeenLastCalledWith('/visits/', expect.objectContaining({
      params: expect.objectContaining({ date_from: '2026-10-18T04:00:00.000Z' }) })))
  })
})
