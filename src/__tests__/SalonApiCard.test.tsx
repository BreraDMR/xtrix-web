import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import SalonApiCard from '../components/business/SalonApiCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

const key = { id: 3, name: 'Zapier', prefix: 'xk_AbCdEfGh', created_at: '2030-05-01T10:00:00Z', last_used_at: null }
const hook = { id: 5, url: 'https://hooks.example.com/x', events: ['visit.created', 'visit.updated', 'visit.cancelled'],
  is_active: true, created_at: '2030-05-01T10:00:00Z', last_status: 'error', last_error: 'HTTP 500', last_attempt_at: '2030-05-02T10:00:00Z' }

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner', business_id: 1 })
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/me/api-keys') return { data: [key] }
    if (url === '/businesses/me/webhooks') return { data: [hook] }
    throw new Error(`unexpected ${url}`)
  })
  vi.spyOn(window, 'confirm').mockReturnValue(true)
})

it('issues a key and shows it once', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { ...key, id: 4, name: 'Sheets', key: 'xk_secret-value' } })
  renderWithProviders(<SalonApiCard />)
  expect(await screen.findByText('xk_AbCdEfGh…')).toBeInTheDocument()
  await userEvent.type(screen.getByLabelText('Key name'), 'Sheets')
  await userEvent.click(screen.getByRole('button', { name: 'Issue key' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/api-keys', { name: 'Sheets' }))
  const shown = await screen.findByRole('status')
  expect(within(shown).getByText('xk_secret-value')).toBeInTheDocument()
  expect(shown).toHaveTextContent('Copy it now')
})

it('revokes a key', async () => {
  vi.mocked(api.delete).mockResolvedValue({ data: null })
  renderWithProviders(<SalonApiCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'Revoke Zapier' }))
  await waitFor(() => expect(api.delete).toHaveBeenCalledWith('/businesses/me/api-keys/3'))
})

it('adds a webhook, shows its secret once and the last delivery error', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: { ...hook, id: 6, url: 'https://hooks.example.com/new', secret: 'abc123secret' } })
  renderWithProviders(<SalonApiCard />)
  expect(await screen.findByText('HTTP 500')).toBeInTheDocument()
  await userEvent.type(screen.getByLabelText('Webhook URL'), 'https://hooks.example.com/new')
  await userEvent.click(screen.getByRole('button', { name: 'Add webhook' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/webhooks', { url: 'https://hooks.example.com/new' }))
  expect(await screen.findByText('abc123secret')).toBeInTheDocument()
  vi.mocked(api.delete).mockResolvedValue({ data: null })
  await userEvent.click(screen.getByRole('button', { name: 'Remove https://hooks.example.com/x' }))
  await waitFor(() => expect(api.delete).toHaveBeenCalledWith('/businesses/me/webhooks/5'))
})
