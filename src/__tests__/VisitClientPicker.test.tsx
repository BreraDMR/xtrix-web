import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import VisitForm from '../components/VisitForm'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

// XT-1152: one field for the client. Typing a name, a phone or an email drops the matching clients
// under it; a name nobody has becomes a new client, created together with the visit.
const jana = { id: 3, full_name: 'Jana Nováková', contact_phone: '+420 777 000 111', contact_email: 'jana@example.cz', language: 'cs', created_at: '2026-10-01T10:00:00' }
const janek = { id: 4, full_name: 'Jan Novák', contact_phone: '+420602123456', language: 'cs', created_at: '2026-10-02T10:00:00' }
const petr = { id: 5, full_name: 'Petr Svoboda', contact_phone: null, language: 'cs', created_at: '2026-10-03T10:00:00' }

const clientField = () => screen.getByRole('combobox', { name: /^Client/ })
// the matches come from the loaded list, so the field opens once it is there
const loaded = () => waitFor(() => expect(screen.getByRole('combobox', { name: /^(Client|Klient)/ })).toBeEnabled())

describe('Visit client picker', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resetStores()
    signIn({ id: 7, role: 'specialist' })
    vi.mocked(api.get).mockImplementation(routes({ '/clients/': [jana, janek, petr], '/services/': [] }))
    vi.mocked(api.post).mockImplementation(async (url) => ({ data: url === '/clients/' ? { ...petr, id: 9, full_name: 'Petra Malá' } : { id: 50 } }))
  })

  it('drops the clients whose name matches while typing, accents or not, and books the picked one', async () => {
    renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}} />)
    await loaded()
    await userEvent.type(clientField(), 'novak')
    const options = within(await screen.findByRole('listbox')).getAllByRole('option')
    expect(options.map((o) => o.textContent)).toEqual([
      expect.stringContaining('Jana Nováková'), expect.stringContaining('Jan Novák'), expect.stringContaining('New client'),
    ])
    await userEvent.click(screen.getByRole('option', { name: /Jan Novák/ }))
    expect(clientField()).toHaveValue('Jan Novák')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /create visit/i }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/visits/', expect.objectContaining({ client_id: 4 })))
    expect(api.post).not.toHaveBeenCalledWith('/clients/', expect.anything())
  })

  it('finds a client by a part of the phone or the email', async () => {
    renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}} />)
    await loaded()
    await userEvent.type(clientField(), '777000')
    expect(await screen.findByRole('option', { name: /Jana Nováková/ })).toBeInTheDocument()
    await userEvent.clear(clientField())
    await userEvent.type(clientField(), 'jana@')
    expect(await screen.findByRole('option', { name: /Jana Nováková/ })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: /Jan Novák\b(?!ová)/ })).not.toBeInTheDocument()
  })

  it('picks with the keyboard', async () => {
    renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}} />)
    await loaded()
    await userEvent.type(clientField(), 'svob')
    await screen.findByRole('option', { name: /Petr Svoboda/ })
    await userEvent.keyboard('{ArrowDown}{Enter}')
    expect(clientField()).toHaveValue('Petr Svoboda')
    await userEvent.click(screen.getByRole('button', { name: /create visit/i }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/visits/', expect.objectContaining({ client_id: 5 })))
  })

  it('creates a new client with the typed name and an optional phone, then books the visit for them', async () => {
    renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}} />)
    await loaded()
    await userEvent.type(clientField(), 'Petra Malá')
    await userEvent.click(await screen.findByRole('option', { name: /New client.*Petra Malá/ }))
    expect(screen.getByText(/new client/i, { selector: 'p' })).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText(/New client's phone/), '+420 608 111 222')
    await userEvent.click(screen.getByRole('button', { name: /create visit/i }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/visits/', expect.objectContaining({ client_id: 9 })))
    expect(api.post).toHaveBeenCalledWith('/clients/', { full_name: 'Petra Malá', contact_phone: '+420 608 111 222' })
    const order = vi.mocked(api.post).mock.calls.map(([url]) => url)
    expect(order.indexOf('/clients/')).toBeLessThan(order.indexOf('/visits/'))
  })

  it('typing again after a pick drops the picked client', async () => {
    renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}} />)
    await loaded()
    await userEvent.type(clientField(), 'svob')
    await userEvent.click(await screen.findByRole('option', { name: /Petr Svoboda/ }))
    await userEvent.type(clientField(), 'x')
    await userEvent.keyboard('{Escape}')
    await userEvent.click(screen.getByRole('button', { name: /create visit/i }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Select client...')
    expect(clientField()).toHaveFocus()
    expect(api.post).not.toHaveBeenCalled()
  })

  it('speaks Czech', async () => {
    const { useLocaleStore } = await import('../store/localeStore')
    useLocaleStore.setState({ locale: 'cs' })
    renderWithProviders(<VisitForm onSuccess={() => {}} onCancel={() => {}} />)
    await loaded()
    await userEvent.type(screen.getByRole('combobox', { name: /^Klient/ }), 'Eva Nová')
    expect(await screen.findByRole('option', { name: /Nový klient.*Eva Nová/ })).toBeInTheDocument()
  })
})
