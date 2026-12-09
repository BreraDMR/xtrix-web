import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ClientReferral from '../components/clients/ClientReferral'
import api from '../api/client'
import { apiError, renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const none = { referred_by: null, friends: [] }

beforeEach(() => { vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner', business_id: 1 }) })

it('notes who brought the client from a search of our own clients', async () => {
  vi.mocked(api.get).mockImplementation(routes({ '/loyalty/referrals/9': none,
    '/clients/': { items: [{ id: 9, full_name: 'Jana' }, { id: 4, full_name: 'Petra Host' }], total: 2, page: 1, per_page: 10, pages: 1 } }))
  vi.mocked(api.put).mockResolvedValue({ data: none })
  renderWithProviders(<ClientReferral clientId={9} />)
  await userEvent.type(await screen.findByLabelText('Who brought them'), 'Petra')
  await userEvent.click(screen.getByRole('button', { name: 'Search' }))
  expect(screen.queryByRole('button', { name: 'Jana' })).not.toBeInTheDocument()  // not themselves
  await userEvent.click(await screen.findByRole('button', { name: 'Petra Host' }))
  await waitFor(() => expect(api.put).toHaveBeenCalledWith('/loyalty/referrals/9', { referred_by_client_id: 4 }))
})

it('shows the host and the friends with their reward state', async () => {
  vi.mocked(api.get).mockImplementation(routes({ '/loyalty/referrals/4': {
    referred_by: { id: 1, full_name: 'Old Friend' },
    friends: [{ id: 9, full_name: 'Jana', rewarded_at: '2030-05-01T10:00:00Z' }, { id: 10, full_name: 'Eva', rewarded_at: null }],
  } }))
  renderWithProviders(<ClientReferral clientId={4} />)
  expect(await screen.findByText('Old Friend')).toBeInTheDocument()
  expect(screen.getByText(/Jana · reward paid/)).toBeInTheDocument()
  expect(screen.getByText(/Eva · waiting for the first visit/)).toBeInTheDocument()
})

it('says why the link was refused', async () => {
  vi.mocked(api.get).mockImplementation(routes({ '/loyalty/referrals/9': { referred_by: { id: 4, full_name: 'Petra Host' }, friends: [] } }))
  vi.mocked(api.put).mockRejectedValue(apiError(409, 'The reward for this client has already been paid; who brought them cannot change.'))
  renderWithProviders(<ClientReferral clientId={9} />)
  await userEvent.click(await screen.findByRole('button', { name: 'Clear' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('already been paid')
})

it('stays away while loyalty does not answer', async () => {
  vi.mocked(api.get).mockRejectedValue(apiError(403, 'Off'))
  const { container } = renderWithProviders(<ClientReferral clientId={9} />)
  await waitFor(() => expect(api.get).toHaveBeenCalled())
  expect(container).toBeEmptyDOMElement()
})
