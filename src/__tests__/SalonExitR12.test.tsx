import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SalonExitCard from '../components/settings/SalonExitCard'
import api from '../api/client'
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

  it('deletes only after the salon name is typed, and can be taken back', async () => {
    renderWithProviders(<SalonExitCard />)
    await userEvent.click(await screen.findByRole('button', { name: 'Delete the salon…' }))
    const confirm = screen.getByRole('button', { name: 'Delete in 90 days' })
    expect(confirm).toBeDisabled()
    await userEvent.type(screen.getByLabelText('Type the salon name to confirm'), 'Rosa Salon')
    expect(confirm).toBeEnabled()
    await userEvent.click(confirm)
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/deletion', { confirm_name: 'Rosa Salon' }))
    expect(await screen.findByText(/will be deleted on/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Keep the salon' }))
    await waitFor(() => expect(api.delete).toHaveBeenCalledWith('/businesses/me/deletion'))
  })
})
