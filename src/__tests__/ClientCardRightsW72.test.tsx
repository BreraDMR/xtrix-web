import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import ClientNotes from '../components/clients/ClientNotes'
import ClientTags from '../components/clients/ClientTags'
import ClientFields from '../components/clients/ClientFields'
import ClientAttendance from '../components/clients/ClientAttendance'
import ClientWorkspace from '../components/clients/ClientWorkspace'
import api from '../api/client'
import type { ClientNoteOut, ClientProfileOut } from '../api/types'
import { apiError, renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))
vi.mock('../hooks/useFeatures', async (original) => ({
  ...(await original<typeof import('../hooks/useFeatures')>()),
  useFeatureOn: () => true,
}))

const note: ClientNoteOut = { id: 7, client_id: 5, business_id: 1, author_id: 1,
  author_name: 'Team Member', body: 'Saved team note', created_at: '2026-10-22T10:00:00Z', updated_at: '2026-10-22T10:00:00Z' }
const profile: ClientProfileOut = { client_id: 5, tags: ['VIP'], preferences: 'Likes tea', online_booking_blocked: false, deposit_required: false }

// what /businesses/me/roles/mine says about the clients section; null = the call fails
let clients: 'view' | 'edit' | null

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); clients = 'view'
  signIn({ id: 3, role: 'employee', business_id: 1 })
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/me/roles/mine') {
      if (clients === null) throw apiError(500, 'down')
      return { data: { role: 'Reception', sections: { clients, visits: 'edit' }, hide_contacts: false, hide_amounts: false } }
    }
    if (url === '/clients/5/notes') return { data: [note] }
    if (url === '/clients/5/profile') return { data: profile }
    if (url === '/businesses/me/client-fields') {
      return { data: [{ id: 1, label: 'Allergy', kind: 'text', options: null, required: false, in_card: true, in_visit: false, in_booking: false, position: 1 }] }
    }
    if (url === '/clients/5/fields') return { data: [{ field_id: 1, value: 'Latex' }] }
    if (url === '/clients/5') return { data: { id: 5, full_name: 'Jana Client', contact_phone: '+420777000111' } }
    throw apiError(404, `unexpected ${url}`)
  })
})

function Card() {
  return <>
    <section aria-label="Notes"><ClientNotes clientId={5} /></section>
    <section aria-label="Tags"><ClientTags clientId={5} /></section>
    <section aria-label="Fields"><ClientFields clientId={5} /></section>
    <ClientAttendance clientId={5} attendance={{ no_shows: 0, late_cancels: 0, rule_reached: false, online_booking_blocked: false } as never} />
  </>
}

const part = (name: string) => within(screen.getByRole('region', { name }))
const rolesAsked = () => vi.mocked(api.get).mock.calls.some(([url]) => url === '/businesses/me/roles/mine')

it('a member whose role only views clients reads the card without editing controls', async () => {
  renderWithProviders(<Card />)
  expect(await part('Notes').findByText('Saved team note')).toBeInTheDocument()
  expect(await part('Tags').findByText('VIP')).toBeInTheDocument()
  expect(await part('Fields').findByDisplayValue('Latex')).toBeDisabled()
  await waitFor(() => expect(rolesAsked()).toBe(true))
  await waitFor(() => expect(part('Notes').queryByRole('textbox')).not.toBeInTheDocument())
  expect(part('Notes').queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument()
  expect(part('Tags').queryByRole('textbox')).not.toBeInTheDocument()
  expect(part('Fields').queryByRole('button', { name: 'Save fields' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Block online booking' })).not.toBeInTheDocument()
})

it('a member whose role edits clients keeps every control', async () => {
  clients = 'edit'
  renderWithProviders(<Card />)
  await part('Notes').findByText('Saved team note')
  await waitFor(() => expect(rolesAsked()).toBe(true))
  expect(await part('Notes').findByRole('textbox', { name: 'A note only your team can see' })).toBeInTheDocument()
  expect(part('Tags').getByRole('textbox', { name: 'Add a tag' })).toBeInTheDocument()
  expect(await part('Fields').findByRole('button', { name: 'Save fields' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Block online booking' })).toBeInTheDocument()
})

it('unknown rights change nothing: the api still answers 403', async () => {
  clients = null
  renderWithProviders(<Card />)
  await part('Notes').findByText('Saved team note')
  await waitFor(() => expect(rolesAsked()).toBe(true))
  expect(part('Notes').getByRole('textbox', { name: 'A note only your team can see' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Block online booking' })).toBeInTheDocument()
})

it('the owner is never asked for a role and edits as before', async () => {
  signIn({ id: 1, role: 'business_owner', business_id: 1 })
  renderWithProviders(<Card />)
  expect(await part('Notes').findByRole('textbox', { name: 'A note only your team can see' })).toBeInTheDocument()
  expect(rolesAsked()).toBe(false)
})

it('the client page offers no "Edit" to a member who only views clients', async () => {
  renderWithProviders(<ClientWorkspace embeddedClientId={5} />)
  expect(await screen.findByRole('heading', { name: 'Jana Client' })).toBeInTheDocument()
  await waitFor(() => expect(rolesAsked()).toBe(true))
  await waitFor(() => expect(screen.queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument())
  expect(screen.getByRole('button', { name: /Print/ })).toBeInTheDocument()
})
