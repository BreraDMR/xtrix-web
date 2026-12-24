import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Layout from '../components/Layout'
import Schedule from '../pages/Schedule'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// W56: a role whose "settings" section is open lets a staff member keep the masters' schedules
vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}))
afterEach(() => { document.body.style.overflow = '' })

const mine = (role: string | null, settings: string) =>
  ({ role, sections: { settings, visits: 'view' }, hide_contacts: false, hide_amounts: false })
const person = (id: number, userId: number, name: string) => ({ id, business_owner_id: 1, employee_user_id: userId,
  is_active: true, employee_user: { id: userId, full_name: name, email: `${userId}@example.com` } })

function mockApi(permissions: ReturnType<typeof mine>) {
  vi.mocked(api.get).mockImplementation((url, config) => {
    if (url === '/schedules/work') {
      const id = Number((config as { params?: { specialist_id?: number } } | undefined)?.params?.specialist_id)
      return Promise.resolve({ data: [{ id, specialist_id: id, weekday: 0, start_time: '09:00:00', end_time: '17:00:00' }] })
    }
    return routes({
      '/businesses/me': { id: 1, name: 'Alpha', timezone: 'Europe/Prague' },
      '/businesses/me/roles/mine': permissions,
      '/employees/': [person(6, 60, 'Desk Admin'), person(7, 70, 'Busy Master')],
      '/schedules/exceptions': [],
      '/schedules/blocks': [],
    })(url, config)
  })
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 60, role: 'specialist', employer_id: 1, full_name: 'Desk Admin' })
})

it.each([['employee', 'admin', 'edit', true], ['employee', 'custom:3', 'view', true], ['employee', null, 'edit', false],
  ['employee', 'master', 'none', false], ['specialist', 'master', 'none', true]])(
  'shows Schedule in the menu of a %s with role %s, settings %s: %s', async (userRole, role, settings, shown) => {
    signIn({ id: 60, role: userRole, employer_id: 1, full_name: 'Desk Admin' })
    mockApi(mine(role, settings))
    renderWithProviders(
      <MemoryRouter initialEntries={['/app/clients']}>
        <Routes><Route path="/app" element={<Layout />}><Route path="clients" element={<h1>Clients screen</h1>} /></Route></Routes>
      </MemoryRouter>, { router: false })
    const nav = await screen.findByRole('navigation', { name: 'PRIMARY' })
    if (shown) expect(await within(nav).findByRole('link', { name: 'Schedule' })).toBeInTheDocument()
    else {
      await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
      expect(within(nav).queryByRole('link', { name: 'Schedule' })).not.toBeInTheDocument()
    }
  })

it('lets settings "edit" pick another master and change their week', async () => {
  mockApi(mine('admin', 'edit'))
  renderWithProviders(<Schedule />)
  const picker = await screen.findByRole('combobox', { name: 'Master' })
  await vi.waitFor(() => expect(within(picker).getAllByRole('option').map((option) => option.textContent))
    .toEqual(['Desk Admin', 'Busy Master']))
  await userEvent.selectOptions(picker, '70')
  await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/schedules/work', { params: { specialist_id: 70 } }))
  expect((await screen.findAllByRole('button', { name: 'Add hours' })).length).toBeGreaterThan(0)
  expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument()
})

it('shows another master to settings "view" without changing anything', async () => {
  mockApi(mine('custom:3', 'view'))
  renderWithProviders(<Schedule />)
  const picker = await screen.findByRole('combobox', { name: 'Master' })
  await vi.waitFor(() => expect(within(picker).getAllByRole('option')).toHaveLength(2))
  await userEvent.selectOptions(picker, '70')
  expect(await screen.findByText('09:00–17:00')).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Add hours' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('tab', { name: 'Days off and blocks' }))
  await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/schedules/blocks', expect.anything()))
  expect(screen.queryAllByRole('button')).toSatisfy((buttons: HTMLElement[]) =>
    buttons.every((button) => button.getAttribute('role') === 'tab' || button.textContent === 'Retry'))
})

it('keeps a staff member without the section on their own schedule', async () => {
  mockApi(mine('master', 'none'))
  renderWithProviders(<Schedule />)
  const picker = await screen.findByRole('combobox', { name: 'Master' })
  await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
  expect(within(picker).getAllByRole('option')).toHaveLength(1)
  expect(api.get).not.toHaveBeenCalledWith('/employees/', expect.anything())
  expect((await screen.findAllByRole('button', { name: 'Add hours' })).length).toBeGreaterThan(0)
})
