import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import AutoExportCard from '../components/settings/AutoExportCard'
import api from '../api/client'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn() } }))

const PAID = 'Attention, you have chosen a paid service. Sorry, this is not possible at the moment. Choose any other interval among the free ones.'
const state = { enabled: false, interval_minutes: 1440, channel: 'email', delivery_enabled: false, last_sent_at: null }

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', business_id: 4 })
  vi.mocked(api.get).mockResolvedValue({ data: state })
  vi.mocked(api.put).mockResolvedValue({ data: { ...state, enabled: true, interval_minutes: 360, channel: 'telegram' } })
})

describe('scheduled data export (D10)', () => {
  it('is off by default, saves a free interval and the channel', async () => {
    renderWithProviders(<AutoExportCard />)
    const toggle = await screen.findByRole('checkbox', { name: 'Send me the salon data on a schedule' })
    expect(toggle).not.toBeChecked()
    // the platform has not switched sending on yet: the owner is told so
    expect(screen.getByText(/not switched on in Xtrix yet/)).toBeInTheDocument()
    await userEvent.click(toggle)
    await userEvent.selectOptions(screen.getByLabelText('Every'), '360')
    await userEvent.selectOptions(screen.getByLabelText('Send export by'), 'telegram')
    await userEvent.click(screen.getByRole('button', { name: 'Save export schedule' }))
    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/auto-export'))
    await waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/me/auto-export', {
      enabled: true, interval_minutes: 360, channel: 'telegram' }))
  })

  it('refuses a paid interval with the plan wording and does not save it', async () => {
    renderWithProviders(<AutoExportCard />)
    await screen.findByRole('checkbox', { name: 'Send me the salon data on a schedule' })
    await userEvent.selectOptions(screen.getByLabelText('Every'), '15')
    expect(screen.getByRole('alert')).toHaveTextContent(PAID)
    expect(screen.getByRole('button', { name: 'Save export schedule' })).toBeDisabled()
    expect(api.put).not.toHaveBeenCalled()
  })
})
