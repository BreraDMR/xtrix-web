import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError, AxiosHeaders, type InternalAxiosRequestConfig } from 'axios'
import VisitForm from '../components/VisitForm'
import api from '../api/client'
import { apiErrorMessage } from '../api/errors'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'
import { pickVisitClient } from '../test/visitClient'

// XT-1169: a lost answer says "no connection", and sending the visit again is the same visit
vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const jana = { id: 3, full_name: 'Jana Nováková', contact_phone: '+420777000111', language: 'cs', created_at: '2026-10-01T10:00:00' }
const NO_CONNECTION = 'No connection to the server. Check the internet and try again.'
const lost = () => new AxiosError('Network Error', 'ERR_NETWORK', { headers: new AxiosHeaders() } as InternalAxiosRequestConfig, {})

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 7, role: 'specialist' })
  vi.mocked(api.get).mockImplementation(routes({ '/clients/': [jana], '/services/': [] }))
})

it('says there is no connection instead of the fallback of the action', () => {
  expect(apiErrorMessage(lost(), 'Unable to load data')).toBe(NO_CONNECTION)
})

it('sends the visit again with the same request id after a lost answer', async () => {
  vi.mocked(api.post).mockRejectedValueOnce(lost()).mockResolvedValue({ data: { id: 9 } })
  renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}} />)
  await pickVisitClient('Jana Nováková')
  await userEvent.click(screen.getByRole('button', { name: /create visit/i }))
  expect(await screen.findByText(NO_CONNECTION)).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: /create visit/i }))
  await waitFor(() => expect(api.post).toHaveBeenCalledTimes(2))
  const [first, second] = vi.mocked(api.post).mock.calls.map(([, body]) => (body as { client_request_id?: string }).client_request_id)
  expect(first).toMatch(/^visit-[A-Za-z0-9-]{8,}$/)
  expect(second).toBe(first)
})
