import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ClientForm from '../components/ClientForm'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 2, role: 'business_owner', business_id: 1 })
  vi.mocked(api.get).mockImplementation(routes({
    '/clients/1': { id: 1, full_name: 'John Doe', language: 'en', preferred_channel: 'sms', created_at: '2026-10-01T10:00:00' },
  }))
  vi.mocked(api.post).mockResolvedValue({ data: {} })
  vi.mocked(api.put).mockResolvedValue({ data: {} })
})

it('creates a client who prefers WhatsApp', async () => {
  const onSuccess = vi.fn()
  renderWithProviders(<ClientForm onSuccess={onSuccess} onCancel={() => {}} />)
  await userEvent.type(screen.getByLabelText(/full name/i), 'Jana')
  const channel = screen.getByLabelText(/preferred channel/i) as HTMLSelectElement
  expect(channel.value).toBe('')
  await userEvent.selectOptions(channel, 'whatsapp')
  await userEvent.click(screen.getByRole('button', { name: /create client/i }))
  await waitFor(() => expect(onSuccess).toHaveBeenCalled())
  expect(api.post).toHaveBeenCalledWith('/clients/', expect.objectContaining({ preferred_channel: 'whatsapp' }))
})

it('clears the preference of an existing client', async () => {
  const onSuccess = vi.fn()
  renderWithProviders(<ClientForm clientId={1} onSuccess={onSuccess} onCancel={() => {}} />)
  const channel = screen.getByLabelText(/preferred channel/i) as HTMLSelectElement
  await waitFor(() => expect(channel.value).toBe('sms'))
  await userEvent.selectOptions(channel, '')
  await userEvent.click(screen.getByRole('button', { name: /update client|save/i }))
  await waitFor(() => expect(onSuccess).toHaveBeenCalled())
  expect(api.put).toHaveBeenCalledWith('/clients/1', expect.objectContaining({ preferred_channel: null }))
})

it('leaves the preference out when nobody touched it', async () => {
  const onSuccess = vi.fn()
  renderWithProviders(<ClientForm clientId={1} onSuccess={onSuccess} onCancel={() => {}} />)
  await waitFor(() => expect((screen.getByLabelText(/full name/i) as HTMLInputElement).value).toBe('John Doe'))
  await userEvent.click(screen.getByRole('button', { name: /update client|save/i }))
  await waitFor(() => expect(onSuccess).toHaveBeenCalled())
  expect(vi.mocked(api.put).mock.calls[0][1]).not.toHaveProperty('preferred_channel')
})
