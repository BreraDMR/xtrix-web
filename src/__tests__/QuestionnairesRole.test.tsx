import { beforeEach, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import Questionnaires from '../pages/Questionnaires'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn(), patch: vi.fn() },
}))

const template = { id: 1, name: 'Intake form', description: null, service_id: null, published_version: 2,
  fields: [{ key: 'allergies', label: 'Allergies', type: 'text', required: false }],
  created_at: '2026-12-20T10:00:00Z', updated_at: '2026-12-20T10:00:00Z' }

function mine(level: string, role: string | null = 'custom:3') {
  return { role, sections: { settings: level }, hide_contacts: false, hide_amounts: false }
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
})

it('W60: a staff role with settings view sees the templates without creating or editing', async () => {
  signIn({ id: 6, role: 'employee', employer_id: 9 })
  vi.mocked(api.get).mockImplementation(routes({ '/businesses/me/questionnaires/': [template], '/services/': [],
    '/businesses/me/roles/mine': mine('view') }))
  renderWithProviders(<Questionnaires />)
  expect(await screen.findByText('Intake form')).toBeInTheDocument()
  await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
  expect(screen.queryByRole('button', { name: 'New questionnaire' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument()
})

it('W60: a staff role with settings edit creates and edits them', async () => {
  signIn({ id: 6, role: 'employee', employer_id: 9 })
  vi.mocked(api.get).mockImplementation(routes({ '/businesses/me/questionnaires/': [template], '/services/': [],
    '/businesses/me/roles/mine': mine('edit') }))
  renderWithProviders(<Questionnaires />)
  expect(await screen.findByRole('button', { name: 'New questionnaire' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument()
})

it('W60: the owner keeps every button without asking for a role', async () => {
  signIn({ id: 5, role: 'business_owner' })
  vi.mocked(api.get).mockImplementation(routes({ '/businesses/me/questionnaires/': [template], '/services/': [] }))
  renderWithProviders(<Questionnaires />)
  expect(await screen.findByRole('button', { name: 'Edit' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'New questionnaire' })).toBeInTheDocument()
  expect(api.get).not.toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything())
})
