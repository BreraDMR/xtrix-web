import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SalonExitCard from '../components/settings/SalonExitCard'
import api from '../api/client'
import { SUPPORT_EMAIL } from '../utils/support'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const business = { id: 4, name: 'Rosa Salon', currency: 'EUR', timezone: 'Europe/Prague', deletion_scheduled_for: null }
const scheduled = { ...business, deletion_scheduled_for: '2027-03-22T10:00:00Z' }

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 4 })
  vi.mocked(api.get).mockImplementation(async (url: string) => (
    url === '/businesses/me/export' ? { data: new Blob(['zip']) } : { data: business }))
  vi.mocked(api.post).mockResolvedValue({ data: scheduled })
  vi.mocked(api.delete).mockResolvedValue({ data: business })
  URL.createObjectURL = vi.fn(() => 'blob:zip')
  URL.revokeObjectURL = vi.fn()
})

describe('leaving Xtrix (R12)', () => {
  it('downloads the whole salon', async () => {
    renderWithProviders(<SalonExitCard />)
    await userEvent.click(await screen.findByRole('button', { name: 'Download all data' }))
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/export', { responseType: 'blob' }))
  })

  it('closes only after the salon name is typed, and can be taken back', async () => {
    renderWithProviders(<SalonExitCard />)
    await userEvent.click(await screen.findByRole('button', { name: 'Close the salon…' }))
    const confirm = screen.getByRole('button', { name: 'Close in 90 days' })
    expect(confirm).toBeDisabled()
    // nothing is erased by itself (decision 23.12), so the text must not promise it
    expect(screen.getByText(/moves to the archive/)).toHaveTextContent(SUPPORT_EMAIL)
    await userEvent.type(screen.getByLabelText('Type the salon name to confirm'), 'Rosa Salon')
    expect(confirm).toBeEnabled()
    await userEvent.click(confirm)
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/deletion', { confirm_name: 'Rosa Salon' }))
    expect(await screen.findByText(/will be closed on/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Keep the salon' }))
    await waitFor(() => expect(api.delete).toHaveBeenCalledWith('/businesses/me/deletion'))
  })

  it('after keeping the salon, says the plan will not renew and can renew it again (XT-1189)', async () => {
    const ending = { id: 22, status: 'pending_cancellation', cancel_at_period_end: true,
      current_period_end: '2027-01-25T03:24:00Z' }
    vi.mocked(api.get).mockImplementation(async (url: string) => (
      url === '/subscriptions/me' ? { data: ending } : { data: scheduled }))
    vi.mocked(api.post).mockResolvedValue({ data: { ...ending, status: 'active', cancel_at_period_end: false } })
    renderWithProviders(<SalonExitCard />)
    await userEvent.click(await screen.findByRole('button', { name: 'Keep the salon' }))
    expect(await screen.findByText(/will not renew after/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Keep renewing' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/subscriptions/22/reactivate', {}))
    expect(await screen.findByText(/renews again/)).toBeInTheDocument()
    expect(screen.queryByText(/will not renew after/)).not.toBeInTheDocument()
  })

  it('says nothing about the plan when it still renews (XT-1189)', async () => {
    vi.mocked(api.get).mockImplementation(async (url: string) => (
      url === '/subscriptions/me' ? { data: { id: 22, status: 'active', cancel_at_period_end: false } } : { data: scheduled }))
    renderWithProviders(<SalonExitCard />)
    await userEvent.click(await screen.findByRole('button', { name: 'Keep the salon' }))
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/subscriptions/me'))
    expect(screen.queryByText(/will not renew after/)).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Keep renewing' })).not.toBeInTheDocument()
  })
})
