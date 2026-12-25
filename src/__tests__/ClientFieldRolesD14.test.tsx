import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import ClientFieldsCard from '../components/business/ClientFieldsCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), put: vi.fn(), post: vi.fn(), delete: vi.fn() } }))

type Field = Schema<'ClientFieldOut'>
const field = (id: number, label: string, extra: Partial<Field> = {}): Field => ({
  id, label, kind: 'text', options: null, required: false, in_card: true, in_visit: false, in_booking: false,
  position: id, visible_roles: [], ...extra,
})
const role = (ref: string, name: string, builtin: boolean) => ({
  ref, name, builtin, sections: {}, hide_contacts: false, hide_amounts: false, id: builtin ? null : 7,
}) as unknown as Schema<'SalonRoleOut'>

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  signIn({ id: 2, role: 'business_owner' })
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/me/client-fields') {
      return { data: [field(1, 'Allergy'), field(2, 'Diagnosis', { visible_roles: ['admin', 'custom:7'] })] }
    }
    if (url === '/businesses/me/roles') {
      return { data: { sections: [], roles: [role('admin', 'admin', true), role('master', 'master', true), role('custom:7', 'Doctor', false)] } }
    }
    throw new Error(`unexpected ${url}`)
  })
  vi.mocked(api.put).mockResolvedValue({ data: {} })
  vi.mocked(api.post).mockResolvedValue({ data: {} })
})

it('shows who sees each field: everyone or the chosen roles', async () => {
  renderWithProviders(<ClientFieldsCard />)
  const allergy = within((await screen.findByText('Allergy')).closest('li')!)
  expect(allergy.getByText(/Visible to: everyone/)).toBeInTheDocument()
  const diagnosis = within(screen.getByText('Diagnosis').closest('li')!)
  expect(await diagnosis.findByText(/Visible to: Administrator, Doctor/)).toBeInTheDocument()
})

it('limits a field to a role and opens it to everyone again', async () => {
  renderWithProviders(<ClientFieldsCard />)
  const allergy = within((await screen.findByText('Allergy')).closest('li')!)
  await userEvent.click(await allergy.findByRole('checkbox', { name: 'Master sees Allergy' }))
  await waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/me/client-fields/1', { visible_roles: ['master'] }))
  const diagnosis = within(screen.getByText('Diagnosis').closest('li')!)
  await userEvent.click(diagnosis.getByRole('checkbox', { name: 'Administrator sees Diagnosis' }))
  await waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/me/client-fields/2', { visible_roles: ['custom:7'] }))
})

it('sends the chosen roles with a new field', async () => {
  renderWithProviders(<ClientFieldsCard />)
  await screen.findByText('Allergy')
  await userEvent.type(screen.getByLabelText('Field name'), 'Notes')
  const form = within(screen.getByRole('group', { name: 'Who sees the new field' }))
  await userEvent.click(await form.findByRole('checkbox', { name: 'Doctor' }))
  await userEvent.click(screen.getByRole('button', { name: 'Add field' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/client-fields',
    expect.objectContaining({ label: 'Notes', visible_roles: ['custom:7'] })))
})
