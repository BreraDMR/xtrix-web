import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import WebAnalyticsCard from '../components/settings/WebAnalyticsCard'
import api from '../api/client'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn() } }))

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 4 })
  vi.mocked(api.get).mockResolvedValue({ data: { enabled: false, ga4_id: null, meta_pixel_id: null } })
  vi.mocked(api.put).mockResolvedValue({ data: { enabled: true, ga4_id: 'G-AB12CD34EF', meta_pixel_id: null } })
})

describe('salon web analytics settings (I5)', () => {
  it('is off by default and saves the ids', async () => {
    renderWithProviders(<WebAnalyticsCard />)
    const toggle = await screen.findByRole('checkbox', { name: 'Use Google Analytics and Meta Pixel on my booking page' })
    expect(toggle).not.toBeChecked()
    await userEvent.click(toggle)
    await userEvent.type(screen.getByLabelText('GA4 measurement ID'), 'G-AB12CD34EF')
    await userEvent.click(screen.getByRole('button', { name: 'Save analytics' }))
    await waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/me/web-analytics', {
      enabled: true, ga4_id: 'G-AB12CD34EF', meta_pixel_id: null }))
    expect(screen.getByText(/only after they agree/)).toBeInTheDocument()
  })
})
