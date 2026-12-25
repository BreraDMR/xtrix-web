import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MorningDigestCard from '../components/settings/MorningDigestCard'
import api from '../api/client'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn() } }))

const business = { id: 4, name: 'Salon', currency: 'EUR', timezone: 'Europe/Prague',
  morning_digest_enabled: false, morning_digest_hour: 8, morning_digest_channel: 'email' }

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 4 })
  vi.mocked(api.get).mockResolvedValue({ data: business })
  vi.mocked(api.put).mockResolvedValue({ data: { ...business, morning_digest_enabled: true, morning_digest_hour: 7,
    morning_digest_channel: 'telegram' } })
})

describe('morning digest settings (R11)', () => {
  it('is off by default and saves the hour and the channel', async () => {
    renderWithProviders(<MorningDigestCard />)
    const toggle = await screen.findByRole('checkbox', { name: 'Send me a morning digest' })
    expect(toggle).not.toBeChecked()
    await userEvent.click(toggle)
    await userEvent.selectOptions(screen.getByLabelText('At'), '7')
    await userEvent.selectOptions(screen.getByLabelText('Send by'), 'telegram')
    await userEvent.click(screen.getByRole('button', { name: 'Save digest' }))
    await waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/4', {
      morning_digest_enabled: true, morning_digest_hour: 7, morning_digest_channel: 'telegram' }))
    expect(screen.getByText(/Europe\/Prague/)).toBeInTheDocument()
  })
})
