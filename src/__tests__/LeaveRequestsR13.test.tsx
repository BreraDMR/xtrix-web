import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LeaveRequests from '../components/schedules/LeaveRequests'
import api from '../api/client'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn() } }))

const pending = {
  id: 7, specialist_id: 5, specialist_name: 'Lena', kind: 'vacation', date_from: '2027-01-10', date_to: '2027-01-12',
  note: 'Sea', status: 'pending', created_at: '2026-12-22T10:00:00Z', visits_in_period: 1,
}
const blocked = { isAxiosError: true, response: { status: 409, data: { error: { detail: { code: 'leave_has_visits', visits: 1 } } } } }

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
})

describe('leave requests (R13)', () => {
  it('a master asks for days off', async () => {
    signIn({ id: 5, role: 'specialist', employer_id: 1, business_id: 4 })
    vi.mocked(api.get).mockResolvedValue({ data: [] })
    vi.mocked(api.post).mockResolvedValue({ data: pending })
    renderWithProviders(<LeaveRequests />)
    await userEvent.selectOptions(await screen.findByLabelText('Kind'), 'vacation')
    await userEvent.type(screen.getByLabelText('From'), '2027-01-10')
    await userEvent.type(screen.getByLabelText('To'), '2027-01-12')
    await userEvent.click(screen.getByRole('button', { name: 'Ask for days off' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/leave-requests/', {
      kind: 'vacation', date_from: '2027-01-10', date_to: '2027-01-12', note: null }))
    expect(screen.queryByRole('button', { name: 'Approve' })).not.toBeInTheDocument()
  })

  it('a manager sees the visits and approves knowingly', async () => {
    signIn({ id: 1, role: 'business_owner', business_id: 4 })
    vi.mocked(api.get).mockImplementation(async (url: string) => ({
      data: url === '/leave-requests/7/visits'
        ? [{ id: 30, date_start: '2027-01-11T10:00:00Z', client_name: 'Eva', status: 'planned' }]
        : [pending],
    }))
    vi.mocked(api.post).mockRejectedValueOnce(blocked).mockResolvedValue({ data: { ...pending, status: 'approved' } })
    renderWithProviders(<LeaveRequests />)
    const row = await screen.findByRole('listitem', { name: /Lena/ })
    expect(within(row).getByText(/1 visit/)).toBeInTheDocument()
    await userEvent.click(within(row).getByRole('button', { name: 'Approve' }))
    expect(await within(row).findByText(/Eva/)).toBeInTheDocument()
    await userEvent.click(within(row).getByRole('button', { name: 'Approve anyway' }))
    await waitFor(() => expect(api.post).toHaveBeenLastCalledWith('/leave-requests/7/approve',
      { acknowledge_visits: true }))
  })
})
