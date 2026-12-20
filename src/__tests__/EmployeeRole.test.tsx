import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EmployeeForm from '../components/EmployeeForm'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const SECTIONS = ['visits', 'clients', 'contacts', 'money', 'payroll', 'reports', 'export', 'campaigns', 'settings', 'stock']
const all = (level: string) => Object.fromEntries(SECTIONS.map((s) => [s, level]))
const roles = {
  sections: SECTIONS,
  roles: [
    { ref: 'admin', name: 'Administrator', builtin: true, sections: all('edit'), hide_contacts: false, hide_amounts: false },
    { ref: 'accountant', name: 'Accountant', builtin: true, sections: all('view'), hide_contacts: false, hide_amounts: false },
    { ref: 'custom:7', id: 7, name: 'Front desk', builtin: false, sections: all('view'), hide_contacts: true, hide_amounts: false },
  ],
}

function employee(role: string | null) {
  return { id: 4, employee_user_id: 9, business_owner_id: 2, position: 'Barber', is_active: true, role,
    employee_user: { id: 9, full_name: 'Petr Novák' } }
}

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner', business_id: 1 })
  vi.mocked(api.put).mockResolvedValue({ data: {} })
})

it('picks a role for the employee and sends it', async () => {
  vi.mocked(api.get).mockImplementation(routes({ '/employees/4': employee(null), '/businesses/me/roles': roles }))
  renderWithProviders(<EmployeeForm employeeId={4} onSuccess={() => {}} onCancel={() => {}} />)
  const select = await screen.findByRole('combobox', { name: 'Role' })
  // the old checkboxes decide while there is no role
  expect(screen.getByRole('checkbox', { name: /create visits/i })).toBeEnabled()
  await userEvent.selectOptions(select, 'custom:7')
  expect(screen.getByRole('option', { name: 'Accountant' })).toBeInTheDocument()
  expect(screen.queryByRole('checkbox', { name: /create visits/i })).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: /save/i }))
  await waitFor(() => expect(api.put).toHaveBeenCalledWith('/employees/4', expect.objectContaining({ role: 'custom:7' })))
})

it('clears the role back to the checkboxes', async () => {
  vi.mocked(api.get).mockImplementation(routes({ '/employees/4': employee('admin'), '/businesses/me/roles': roles }))
  renderWithProviders(<EmployeeForm employeeId={4} onSuccess={() => {}} onCancel={() => {}} />)
  const select = await screen.findByRole('combobox', { name: 'Role' })
  await waitFor(() => expect(select).toHaveValue('admin'))
  await userEvent.selectOptions(select, '')
  await userEvent.click(screen.getByRole('button', { name: /save/i }))
  await waitFor(() => expect(api.put).toHaveBeenCalledWith('/employees/4', expect.objectContaining({ role: null })))
})
