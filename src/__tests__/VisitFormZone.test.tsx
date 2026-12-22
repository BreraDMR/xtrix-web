import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fireEvent, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import VisitForm from '../components/VisitForm'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

// W16: the calendar shows the salon's time zone, so the visit form must too, whatever zone the browser is in.
// Tokyo has no summer time and differs from both the server (UTC) and a Prague laptop.
const salon = { id: 1, name: 'Lotos', business_type: 'salon', timezone: 'Asia/Tokyo', currency: 'CZK' }
const jana = { id: 3, full_name: 'Jana Nováková', contact_phone: '+420777000111', language: 'cs', created_at: '2026-10-01T10:00:00' }
const visit = { id: 9, client_id: 3, specialist_id: 7, service_name: 'Haircut', status: 'planned',
  date_start: '2026-03-10T01:30:00Z', date_end: '2026-03-10T02:15:00Z', items: [] }

const start = () => screen.getByLabelText(/Start Date & Time/) as HTMLInputElement
const end = () => screen.getByLabelText(/End Date & Time/) as HTMLInputElement

describe('the visit form in the salon time zone', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 7, role: 'specialist' })
    vi.mocked(api.get).mockImplementation(routes({ '/clients/': [jana], '/services/': [], '/businesses/me': salon, '/visits/9': visit }))
    vi.mocked(api.post).mockResolvedValue({ data: { id: 10 } })
    vi.mocked(api.put).mockResolvedValue({ data: { id: 9 } })
  })

  it('shows a slot picked in the calendar at the salon time', async () => {
    renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}}
      initialDateStart={new Date('2026-03-10T00:00:00Z')} initialDateEnd={new Date('2026-03-10T01:00:00Z')} />)
    await waitFor(() => expect(start().value).toBe('2026-03-10T09:00'))
    expect(end().value).toBe('2026-03-10T10:00')
  })

  it('opens a saved visit at the salon time and sends a new time back as the right instant', async () => {
    renderWithProviders(<VisitForm visitId={9} onSuccess={() => {}} onCancel={() => {}} />)
    await waitFor(() => expect(start().value).toBe('2026-03-10T10:30'))
    expect(end().value).toBe('2026-03-10T11:15')
    fireEvent.change(start(), { target: { value: '2026-03-11T10:00' } })
    fireEvent.change(end(), { target: { value: '2026-03-11T11:00' } })
    await userEvent.click(screen.getByRole('button', { name: /save|update/i }))
    await waitFor(() => expect(api.put).toHaveBeenCalledWith('/visits/9', expect.objectContaining({
      date_start: '2026-03-11T01:00:00.000Z', date_end: '2026-03-11T02:00:00.000Z',
    })))
  })

  it('says in which time zone the times are when the browser is elsewhere', async () => {
    renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}} />)
    expect(await screen.findByText(/Asia\/Tokyo/)).toBeInTheDocument()
  })
})
