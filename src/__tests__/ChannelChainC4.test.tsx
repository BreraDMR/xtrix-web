import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import ChannelChainCard from '../components/business/ChannelChainCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn() } }))

// C4: visit messages fall back to the salon's own WhatsApp / SMS
let chain: Schema<'ChannelChainOut'>

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner' })
  chain = { enabled: false, channels: [], available: ['whatsapp', 'sms'], delivery_enabled: true }
  vi.mocked(api.get).mockImplementation(async () => ({ data: chain }))
  vi.mocked(api.put).mockImplementation(async (_url, body) => ({ data: { ...chain, ...(body as object) } }))
})

it('saves the order the salon picks from its verified channels', async () => {
  renderWithProviders(<ChannelChainCard />)
  await userEvent.click(await screen.findByRole('checkbox', { name: /hand the message on/i }))
  await userEvent.selectOptions(screen.getByLabelText('Order'), 'sms,whatsapp')
  await userEvent.click(screen.getByRole('button', { name: 'Save chain' }))
  await waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/me/channel-chain',
    { enabled: true, channels: ['sms', 'whatsapp'] }))
})

it('says what is missing: an account, or the server switch', async () => {
  chain = { enabled: false, channels: [], available: [], delivery_enabled: false }
  renderWithProviders(<ChannelChainCard />)
  expect(await screen.findByText(/Connect and verify WhatsApp or SMS above/)).toBeInTheDocument()
  expect(screen.getByText(/not switched on for this server yet/i)).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Save chain' })).not.toBeInTheDocument()
})
