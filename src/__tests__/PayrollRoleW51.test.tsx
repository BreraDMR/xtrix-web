import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Layout from '../components/Layout'
import Employees from '../pages/Employees'
import EmployeeSalary from '../pages/EmployeeSalary'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// W51: a role whose "payroll" section is open lets an accountant see the staff and pay the others
vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}))
vi.mock('../components/PayrollSchemeCard', () => ({ default: () => <p>Payroll schemes card</p> }))
afterEach(() => { document.body.style.overflow = '' })

const mine = (role: string | null, payroll: string) =>
  ({ role, sections: { payroll, visits: 'view' }, hide_contacts: false, hide_amounts: false })
const person = (id: number, userId: number, name: string) => ({ id, business_owner_id: 1, employee_user_id: userId, position: 'Master',
  is_active: true, commission_percentage: 10, base_salary: 1200, hired_at: '2026-01-20T10:00:00Z',
  employee_user: { id: userId, full_name: name, email: `${userId}@example.com`, phone: null } })
const other = person(7, 70, 'Other Master')
const me = person(6, 60, 'Acc Ountant')

function mockApi(permissions: ReturnType<typeof mine>) {
  vi.mocked(api.get).mockImplementation(routes({
    '/businesses/me': { id: 1, name: 'Alpha', currency: 'EUR', timezone: 'Europe/Prague' },
    '/businesses/me/roles/mine': permissions,
    '/employees/': [me, other],
    '/employees/7': other,
    '/employees/6': me,
    '/employees/7/salary/current': null,
    '/employees/6/salary/current': null,
    '/employees/7/salary/history': [],
    '/employees/6/salary/history': [],
  }))
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 60, role: 'employee', employer_id: 1 })
})

it.each([['accountant', 'edit', true], [null, 'edit', false], ['master', 'none', false]])(
  'shows Employees in the menu for role %s with payroll %s: %s', async (role, payroll, shown) => {
    mockApi(mine(role, payroll))
    renderWithProviders(
      <MemoryRouter initialEntries={['/app/clients']}>
        <Routes><Route path="/app" element={<Layout />}><Route path="clients" element={<h1>Clients screen</h1>} /></Route></Routes>
      </MemoryRouter>, { router: false })
    const nav = await screen.findByRole('navigation', { name: 'PRIMARY' })
    if (shown) expect(await within(nav).findByRole('link', { name: 'Employees' })).toBeInTheDocument()
    else {
      await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
      expect(within(nav).queryByRole('link', { name: 'Employees' })).not.toBeInTheDocument()
    }
  })

it('lists the staff to a payroll role without hiring, editing or firing', async () => {
  mockApi(mine('custom:4', 'view'))
  renderWithProviders(<Employees />)
  expect(await screen.findByText('Other Master')).toBeInTheDocument()
  expect(screen.getAllByRole('button', { name: 'Salary' }).length).toBeGreaterThan(0)
  expect(screen.queryByRole('button', { name: /add employee/i })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Fire' })).not.toBeInTheDocument()
})

function renderSalary(id: number) {
  return renderWithProviders(
    <MemoryRouter initialEntries={[`/app/employees/${id}/salary`]}>
      <Routes><Route path="/app/employees/:id/salary" element={<EmployeeSalary />} /></Routes>
    </MemoryRouter>, { router: false })
}

it('lets payroll "edit" calculate another salary but not change base pay', async () => {
  mockApi(mine('accountant', 'edit'))
  renderSalary(7)
  expect(await screen.findByRole('button', { name: 'Calculate Salary' })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Edit Salary' })).not.toBeInTheDocument()
})

it('never offers to change your own salary', async () => {
  mockApi(mine('accountant', 'edit'))
  renderSalary(6)
  expect(await screen.findByText('No unpaid salary')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Calculate Salary' })).not.toBeInTheDocument()
})

it('lets payroll "view" read without calculating', async () => {
  mockApi(mine('custom:4', 'view'))
  renderSalary(7)
  expect(await screen.findByText('No unpaid salary')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Calculate Salary' })).not.toBeInTheDocument()
})
