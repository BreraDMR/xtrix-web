import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'

import api from '../api/client'
import Business from '../pages/Business'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const salon = { id: 1, name: 'Salon Lena', business_type: 'salon', currency: 'CZK', created_at: '2026-10-01T10:00:00' }

beforeEach(() => {
  vi.clearAllMocks(); resetStores()
  vi.mocked(api.get).mockImplementation(routes({ '/businesses/me': salon, '/businesses/1': salon }))
})

it('sends the owner to the messaging tab, where the channel is chosen for each message', async () => {
  signIn({ id: 2, role: 'business_owner', business_id: 1 })
  renderWithProviders(<Business />)
  expect(await screen.findByRole('link', { name: 'Choose channels' })).toHaveAttribute('href', '/app/subscription?tab=messaging')
  // one place to choose: the older chain for all messages at once is not read or saved here any more
  expect(vi.mocked(api.get).mock.calls.map(([url]) => url)).not.toContain('/businesses/me/channel-chain')
})

it('keeps that away from staff', async () => {
  signIn({ id: 3, role: 'employee', business_id: 1 })
  renderWithProviders(<Business />)
  await screen.findByRole('heading', { level: 1 })
  expect(screen.queryByRole('link', { name: 'Choose channels' })).not.toBeInTheDocument()
})
