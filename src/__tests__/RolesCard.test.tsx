import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import api from '../api/client'
import RolesCard from '../components/business/RolesCard'
import { apiError, renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const SECTIONS = ['visits', 'clients', 'contacts', 'money', 'payroll', 'reports', 'export', 'campaigns', 'settings', 'stock']
const all = (level: string) => Object.fromEntries(SECTIONS.map((s) => [s, level]))
let body: { sections: string[]; roles: object[] }

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner', business_id: 1 })
  body = { sections: SECTIONS, roles: [
    { ref: 'master', name: 'Master', builtin: true, sections: all('none'), hide_contacts: false, hide_amounts: false },
    { ref: 'custom:7', id: 7, name: 'Front desk', builtin: false, sections: { ...all('none'), visits: 'edit' }, hide_contacts: true, hide_amounts: false },
  ] }
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/businesses/me/roles') return { data: body }
    throw new Error(`unexpected ${url}`)
  })
})

function row(name: string) {
  return screen.getByText(name).closest('li') as HTMLElement
}

it('lists the ready roles and the salon roles', async () => {
  renderWithProviders(<RolesCard />)
  expect(await screen.findByText('Master')).toBeInTheDocument()
  expect(within(row('Master')).queryByRole('button', { name: 'Edit' })).not.toBeInTheDocument()
  expect(within(row('Front desk')).getByRole('button', { name: 'Edit' })).toBeInTheDocument()
})

it('makes a salon role with a level for each section', async () => {
  vi.mocked(api.post).mockResolvedValue({ data: {} })
  renderWithProviders(<RolesCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'New role' }))
  await userEvent.type(screen.getByLabelText('Role name'), 'Reception')
  await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Visits' }), 'edit')
  await userEvent.selectOptions(screen.getByRole('combobox', { name: 'Money' }), 'view')
  await userEvent.click(screen.getByRole('checkbox', { name: 'Hide amounts' }))
  await userEvent.click(screen.getByRole('button', { name: 'Save role' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/businesses/me/roles', expect.objectContaining({
    name: 'Reception', hide_amounts: true, hide_contacts: false,
    sections: expect.objectContaining({ visits: 'edit', money: 'view', payroll: 'none' }),
  })))
})

it('edits and removes a salon role, and says when it is still in use', async () => {
  vi.spyOn(window, 'confirm').mockReturnValue(true)
  vi.mocked(api.put).mockResolvedValue({ data: {} })
  vi.mocked(api.delete).mockRejectedValue(apiError(409, 'Staff still have this role'))
  renderWithProviders(<RolesCard />)
  await userEvent.click(within(await screen.findByText('Front desk').then((el) => el.closest('li') as HTMLElement)).getByRole('button', { name: 'Edit' }))
  expect(screen.getByRole('combobox', { name: 'Visits' })).toHaveValue('edit')
  expect(screen.getByRole('checkbox', { name: 'Hide phone and e-mail' })).toBeChecked()
  await userEvent.click(screen.getByRole('button', { name: 'Save role' }))
  await waitFor(() => expect(api.put).toHaveBeenCalledWith('/businesses/me/roles/7', expect.objectContaining({ name: 'Front desk' })))
  await userEvent.click(within(row('Front desk')).getByRole('button', { name: 'Remove' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Staff still have this role')
})

it('says in the list which roles hide contacts or amounts', async () => {
  body.roles.push({ ref: 'custom:8', id: 8, name: 'Quiet', builtin: false, sections: all('none'), hide_contacts: false,
    hide_amounts: true })
  renderWithProviders(<RolesCard />)
  await screen.findByText('Front desk')
  expect(within(row('Front desk')).getByText(/Phone and e-mail hidden/)).toBeInTheDocument()
  expect(within(row('Quiet')).getByText(/Amounts hidden/)).toBeInTheDocument()
  expect(within(row('Master')).queryByText(/hidden/)).not.toBeInTheDocument()
})
