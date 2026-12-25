import { beforeEach, expect, it, vi } from 'vitest'
import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes, useLocation } from 'react-router-dom'

import api from '../api/client'
import GlobalSearch from '../components/GlobalSearch'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// XT-1207: one search in the header (Ctrl+K / Cmd+K) over the salon's clients and visits, plus quick actions.
// The api scopes both lists to the role and the salon; a section the role closes is not even asked for.
vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const client = { id: 3, full_name: 'Jana Dvořák', contact_phone: '+420 777 111 222' }
const visit = { id: 41, client_id: 3, client_name: 'Jana Dvořák', service_name: 'Cut', status: 'planned',
  date_start: '2026-12-28T10:00:00Z', specialist_id: 1 }

function Where() {
  const location = useLocation()
  return <output aria-label="location">{location.pathname + location.search}</output>
}

function setup(props: Partial<Parameters<typeof GlobalSearch>[0]> = {}) {
  const onNewVisit = vi.fn(), onOpenVisit = vi.fn()
  renderWithProviders(<Routes><Route path="*" element={<>
    <GlobalSearch clients visits canCreate canAddClient onNewVisit={onNewVisit} onOpenVisit={onOpenVisit} {...props} /><Where />
  </>} /></Routes>)
  return { onNewVisit, onOpenVisit }
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 1, role: 'business_owner', full_name: 'Olga Owner', business_id: 1 })
  vi.mocked(api.get).mockImplementation(routes({ '/clients/': [client], '/visits/': [visit] }) as never)
})

it('opens with Ctrl+K and finds clients and visits of the salon', async () => {
  const { onOpenVisit } = setup()
  fireEvent.keyDown(document, { key: 'k', ctrlKey: true })
  const dialog = await screen.findByRole('dialog', { name: 'Search' }, { timeout: 3000 })
  await userEvent.type(within(dialog).getByRole('searchbox'), 'Jan')
  await waitFor(() => expect(api.get).toHaveBeenCalledWith('/clients/', expect.objectContaining({
    params: expect.objectContaining({ q: 'Jan', per_page: 5 }) })), { timeout: 3000 })
  expect(api.get).toHaveBeenCalledWith('/visits/', expect.objectContaining({ params: expect.objectContaining({ q: 'Jan', per_page: 5 }) }))
  expect(await within(dialog).findByRole('group', { name: 'Clients' }, { timeout: 3000 })).toBeInTheDocument()
  const visits = within(dialog).getByRole('group', { name: 'Visits' })
  await userEvent.click(within(visits).getByRole('button', { name: /Jana Dvořák.*Cut/ }))
  expect(onOpenVisit).toHaveBeenCalledWith(41)
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  fireEvent.keyDown(document, { key: 'k', metaKey: true })
  await userEvent.type(within(await screen.findByRole('dialog', {}, { timeout: 3000 })).getByRole('searchbox'), 'Jan')
  await userEvent.click(within(await screen.findByRole('group', { name: 'Clients' }, { timeout: 3000 })).getByRole('button', { name: /Jana Dvořák/ }))
  expect(screen.getByLabelText('location')).toHaveTextContent('/app/clients/3')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

it('does not ask for a section the role closes, and waits for two letters', async () => {
  setup({ clients: false, canAddClient: false })
  await userEvent.click(screen.getByRole('button', { name: 'Search' }))
  const box = within(await screen.findByRole('dialog', {}, { timeout: 3000 })).getByRole('searchbox')
  await userEvent.type(box, 'J')
  expect(api.get).not.toHaveBeenCalled()
  await userEvent.type(box, 'a')
  await waitFor(() => expect(api.get).toHaveBeenCalledWith('/visits/', expect.anything()), { timeout: 3000 })
  expect(api.get).not.toHaveBeenCalledWith('/clients/', expect.anything())
  expect(screen.queryByRole('button', { name: 'New client' })).not.toBeInTheDocument()
})

it('offers the quick actions and closes with Escape', async () => {
  const { onNewVisit } = setup()
  await userEvent.click(screen.getByRole('button', { name: 'Search' }))
  await userEvent.click(within(await screen.findByRole('dialog', {}, { timeout: 3000 })).getByRole('button', { name: 'New Visit' }))
  expect(onNewVisit).toHaveBeenCalled()
  await userEvent.click(screen.getByRole('button', { name: 'Search' }))
  await userEvent.click(within(await screen.findByRole('dialog', {}, { timeout: 3000 })).getByRole('button', { name: 'New client' }))
  expect(screen.getByLabelText('location')).toHaveTextContent('/app/clients?new=1')
  await userEvent.click(screen.getByRole('button', { name: 'Search' }))
  await screen.findByRole('dialog', {}, { timeout: 3000 })
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
})

it('offers "New client" only to those who may add clients', async () => {
  setup({ canAddClient: false })
  await userEvent.click(screen.getByRole('button', { name: 'Search' }))
  const dialog = within(await screen.findByRole('dialog', {}, { timeout: 3000 }))
  expect(dialog.getByRole('button', { name: 'New Visit' })).toBeInTheDocument()
  expect(dialog.queryByRole('button', { name: 'New client' })).not.toBeInTheDocument()
})

it('hides the creating actions in read-only mode', async () => {
  setup({ canCreate: false })
  await userEvent.click(screen.getByRole('button', { name: 'Search' }))
  expect(within(await screen.findByRole('dialog', {}, { timeout: 3000 })).queryByRole('button', { name: 'New Visit' })).not.toBeInTheDocument()
  expect(within(await screen.findByRole('dialog', {}, { timeout: 3000 })).queryByRole('button', { name: 'New client' })).not.toBeInTheDocument()
})

it('opens the new client form when "New client" lands on the clients page', async () => {
  const { MemoryRouter } = await import('react-router-dom')
  const { render } = await import('@testing-library/react')
  const { QueryClient, QueryClientProvider } = await import('@tanstack/react-query')
  const Clients = (await import('../pages/Clients')).default
  const page = () => render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    <MemoryRouter initialEntries={['/app/clients?new=1']}><Clients /></MemoryRouter></QueryClientProvider>)
  page()
  expect(await screen.findByLabelText(/Full Name/)).toBeInTheDocument()
})
