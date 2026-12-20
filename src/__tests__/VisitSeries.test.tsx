import { describe, it, expect, vi, beforeEach } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import VisitForm from '../components/VisitForm'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const jana = { id: 3, full_name: 'Jana Nováková', contact_phone: '+420777000111', language: 'cs', created_at: '2026-10-01T10:00:00' }
const visit = {
  id: 21, client_id: 3, specialist_id: 7, late_cancel: false, service_id: null, service_name: 'Massage',
  date_start: '2030-05-06T08:00:00Z', date_end: '2030-05-06T09:00:00Z', created_at: '2030-05-01T08:00:00Z',
  status: 'planned', note: null, price: 100, payment_method: null, items: [], series_id: 4,
}

async function pickClient() {
  const option = await screen.findByRole('option', { name: 'Jana Nováková' })
  await userEvent.selectOptions(option.closest('select')!, option)
}

describe('recurring visits in the visit form (H1)', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 7, role: 'specialist' })
    vi.mocked(api.get).mockImplementation(routes({ '/clients/': [jana], '/services/': [], '/visits/21': visit,
      '/visits/30': { ...visit, id: 30 } }))
  })

  it('books a weekly series and says which times were taken', async () => {
    vi.mocked(api.post).mockResolvedValue({ data: { series_id: 4, created: [30, 31, 32],
      skipped: [{ date_start: '2030-05-20T08:00:00Z', code: 'time_slot_taken' }] } })
    const success = vi.fn()
    renderWithProviders(<VisitForm onSuccess={success} onCancel={() => {}} />)
    await pickClient()
    await userEvent.selectOptions(screen.getByLabelText('Repeat'), 'week')
    await userEvent.clear(screen.getByLabelText('Visits in all'))
    await userEvent.type(screen.getByLabelText('Visits in all'), '4')
    await userEvent.click(screen.getByRole('button', { name: /create visit/i }))

    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/visits/series', expect.objectContaining({
      every: 'week', interval: 1, count: 4, visit: expect.objectContaining({ client_id: 3, specialist_id: 7 }) })))
    expect(await screen.findByText(/Booked 3\. These times were taken and skipped: 20\.05\.2030/)).toBeInTheDocument()
    expect(success).not.toHaveBeenCalled()
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(success).toHaveBeenCalledOnce()
  })

  it('cancels this visit and the following of its series', async () => {
    vi.mocked(api.post).mockResolvedValue({ data: { cancelled: [21, 22] } })
    const success = vi.fn()
    renderWithProviders(<VisitForm visitId={21} onSuccess={success} onCancel={() => {}} />)
    await userEvent.click(await screen.findByRole('button', { name: 'Cancel this and the following' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/visits/series/4/cancel', { from_visit_id: 21 }))
    await waitFor(() => expect(success).toHaveBeenCalled())
  })
})
