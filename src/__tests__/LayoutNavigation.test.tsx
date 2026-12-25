import { afterAll, afterEach, beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Layout from '../components/Layout'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn() },
}))
vi.mock('../components/VisitForm', () => ({ default: ({ onSuccess, onCancel }: { onSuccess: () => void; onCancel: () => void }) =>
  <div><p>Creating a visit</p><button onClick={onSuccess}>Save fixture</button><button onClick={onCancel}>Cancel fixture</button></div> }))

// jsdom has no modal dialogs, the side panel only needs open/close
const originalShow = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'showModal')
const originalClose = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'close')
Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { configurable: true, value: function(this: HTMLDialogElement) { this.open = true } })
Object.defineProperty(HTMLDialogElement.prototype, 'close', { configurable: true, value: function(this: HTMLDialogElement) { this.open = false } })
afterAll(() => {
  if (originalShow) Object.defineProperty(HTMLDialogElement.prototype, 'showModal', originalShow)
  else Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
  if (originalClose) Object.defineProperty(HTMLDialogElement.prototype, 'close', originalClose)
  else Reflect.deleteProperty(HTMLDialogElement.prototype, 'close')
})
afterEach(() => { document.body.style.overflow = '' })

function renderLayout() {
  return renderWithProviders(
    <MemoryRouter initialEntries={['/app/clients']}>
      <Routes>
        <Route path="/app" element={<Layout />}>
          <Route index element={<h1>Dashboard screen</h1>} />
          <Route path="clients" element={<h1>Clients screen</h1>} />
        </Route>
      </Routes>
    </MemoryRouter>,
    { router: false },
  )
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 5, role: 'business_owner' })
  vi.mocked(api.get).mockImplementation(routes({ '/businesses/me': null }))
})

it('opens the dashboard from the X logo on the clients screen', async () => {
  renderLayout()
  expect(await screen.findByRole('heading', { name: 'Clients screen' })).toBeInTheDocument()
  await userEvent.click(screen.getByRole('link', { name: 'Xtrix' }))
  expect(await screen.findByRole('heading', { name: 'Dashboard screen' })).toBeInTheDocument()
  expect(within(screen.getByRole('navigation', { name: 'PRIMARY' })).getByRole('link', { name: 'Today' })).toHaveAttribute('aria-current', 'page')
})

it('toggles desktop navigation without opening the mobile menu or changing role links', async () => {
  signIn({ id: 5, role: 'employee', employer_id: 9 })
  renderLayout()
  const toggle = screen.getByRole('button', { name: 'Collapse menu' })
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await userEvent.click(toggle)
  expect(screen.getByRole('button', { name: 'Expand menu' })).toHaveAttribute('aria-expanded', 'false')
  expect(screen.queryByRole('dialog', { name: 'PRIMARY' })).not.toBeInTheDocument()
  expect(screen.queryByRole('link', { name: 'Finance' })).not.toBeInTheDocument()
  expect(within(screen.getByRole('navigation', { name: 'PRIMARY' })).getByRole('link', { name: 'Clients' })).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Expand menu' }))
  expect(screen.getByRole('button', { name: 'Collapse menu' })).toHaveAttribute('aria-expanded', 'true')
})

it('keeps icon links named, titled and marked as current in compact mode', async () => {
  renderLayout()
  await userEvent.click(screen.getByRole('button', { name: 'Collapse menu' }))
  const clients = within(screen.getByRole('navigation', { name: 'PRIMARY' })).getByRole('link', { name: 'Clients' })
  expect(clients).toHaveAttribute('aria-label', 'Clients')
  expect(clients).toHaveAttribute('title', 'Clients')
  expect(clients).toHaveAttribute('aria-current', 'page')
  clients.focus()
  expect(clients).toHaveFocus()
  await userEvent.keyboard('{Enter}')
  expect(await screen.findByRole('heading', { name: 'Clients screen' })).toBeInTheDocument()
})

it('restores the selected menu density after a remount', async () => {
  const view = renderLayout()
  await userEvent.click(screen.getByRole('button', { name: 'Collapse menu' }))
  view.unmount()
  renderLayout()
  expect(screen.getByRole('button', { name: 'Expand menu' })).toHaveAttribute('aria-expanded', 'false')
})

it('ignores an invalid saved menu density', () => {
  localStorage.setItem('xtrix.sidebar.compact', '{broken')
  renderLayout()
  expect(screen.getByRole('button', { name: 'Collapse menu' })).toHaveAttribute('aria-expanded', 'true')
})

it('can toggle when browser storage cannot be read or written', async () => {
  const get = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('storage blocked') })
  const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('storage blocked') })
  try {
    renderLayout()
    await userEvent.click(screen.getByRole('button', { name: 'Collapse menu' }))
    expect(screen.getByRole('button', { name: 'Expand menu' })).toHaveAttribute('aria-expanded', 'false')
  } finally {
    get.mockRestore()
    set.mockRestore()
  }
})


it('offers daily destinations on mobile and returns focus to More after closing the full menu', async () => {
  renderLayout()
  const quick = screen.getByRole('navigation', { name: 'Quick navigation' })
  expect(within(quick).getByRole('link', { name: 'Clients' })).toHaveAttribute('aria-current', 'page')
  expect(within(quick).getByRole('link', { name: 'Calendar' })).toHaveAttribute('href', '/app/calendar')
  const more = within(quick).getByRole('button', { name: 'More' })
  await userEvent.click(more)
  expect(screen.getByRole('dialog', { name: 'PRIMARY' })).toBeInTheDocument()
  await userEvent.keyboard('{Escape}')
  expect(screen.queryByRole('dialog', { name: 'PRIMARY' })).not.toBeInTheDocument()
  expect(more).toHaveFocus()
})

it('offers My Salary to staff but not to a solo specialist who has no employer', () => {
  signIn({ id: 6, role: 'specialist', employer_id: 9 })
  const { unmount } = renderLayout()
  expect(within(screen.getByRole('navigation', { name: 'PRIMARY' })).getByRole('link', { name: 'My Salary' })).toBeInTheDocument()
  unmount()
  signIn({ id: 7, role: 'specialist', employer_id: null })
  renderLayout()
  expect(within(screen.getByRole('navigation', { name: 'PRIMARY' })).queryByRole('link', { name: 'My Salary' })).not.toBeInTheDocument()
})

it('links the specialist profile only for specialists', async () => {
  signIn({ id: 6, role: 'specialist' })
  const { unmount } = renderLayout()
  const nav = () => within(screen.getByRole('navigation', { name: 'PRIMARY' }))
  expect(await nav().findByRole('link', { name: 'Profile' })).toHaveAttribute('href', '/app/profile')
  unmount()

  signIn({ id: 5, role: 'business_owner' })
  renderLayout()
  expect(await screen.findByRole('heading', { name: 'Clients screen' })).toBeInTheDocument()
  expect(nav().queryByRole('link', { name: 'Profile' })).not.toBeInTheDocument()
})

const groupLinks = (name: string) => within(within(screen.getByRole('navigation', { name: 'PRIMARY' })).getByRole('group', { name }))
  .getAllByRole('link').map(link => link.getAttribute('aria-label'))

it('splits daily work from management, reports and system pages for an owner', async () => {
  renderLayout()
  expect(await screen.findByRole('heading', { name: 'Clients screen' })).toBeInTheDocument()
  expect(groupLinks('PRIMARY')).toEqual(['Today', 'Calendar', 'Clients', 'Visits', 'Tasks', 'Inbox', 'Waitlist'])
  expect(groupLinks('MANAGE')).toEqual(['Services', 'Schedule', 'Questionnaires', 'Employees', 'Products', 'Loyalty', 'Campaigns'])
  expect(groupLinks('REPORTS')).toEqual(['Payments', 'Analytics', 'Action log'])
  expect(groupLinks('SYSTEM')).toEqual(['Business', 'Billing', 'Notifications', 'Import', 'Settings'])
})

it('keeps staff on daily pages without empty report or manage groups', async () => {
  signIn({ id: 5, role: 'employee', employer_id: 9 })
  renderLayout()
  expect(await screen.findByRole('heading', { name: 'Clients screen' })).toBeInTheDocument()
  expect(groupLinks('PRIMARY')).toEqual(['Today', 'Calendar', 'Clients', 'Visits', 'Tasks'])
  expect(groupLinks('MANAGE')).toEqual(['Services'])
  expect(screen.queryByRole('group', { name: 'REPORTS' })).not.toBeInTheDocument()
  expect(groupLinks('SYSTEM')).toEqual(['My Salary', 'Settings'])
})

it('says which role the signed-in person works in', async () => {
  const { unmount } = renderLayout()
  const sidebar = () => within(screen.getByRole('complementary', { name: 'PRIMARY' }))
  expect(await sidebar().findByText('Business owner')).toBeInTheDocument()
  unmount()
  signIn({ id: 5, role: 'employee', employer_id: 9 })
  renderLayout()
  expect(await sidebar().findByText('Employee')).toBeInTheDocument()
  expect(sidebar().queryByText('Business owner')).not.toBeInTheDocument()
})

it('creates a visit from one header button on any page and returns focus to it', async () => {
  const view = renderLayout()
  expect(await screen.findByRole('heading', { name: 'Clients screen' })).toBeInTheDocument()
  const invalidate = vi.spyOn(view.queryClient, 'invalidateQueries')
  const create = await within(screen.getByRole('banner')).findByRole('button', { name: 'New Visit' })
  expect(screen.getAllByRole('button', { name: 'New Visit' })).toHaveLength(1)
  await userEvent.click(create)
  const panel = screen.getByRole('dialog', { name: 'New Visit' })
  expect(within(panel).getByText('Creating a visit')).toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Clients screen' })).toBeInTheDocument()
  await userEvent.click(within(panel).getByRole('button', { name: 'Cancel fixture' }))
  expect(screen.queryByRole('dialog', { name: 'New Visit' })).not.toBeInTheDocument()
  expect(create).toHaveFocus()

  await userEvent.click(create)
  await userEvent.click(within(screen.getByRole('dialog', { name: 'New Visit' })).getByRole('button', { name: 'Save fixture' }))
  expect(screen.queryByRole('dialog', { name: 'New Visit' })).not.toBeInTheDocument()
  expect(invalidate).toHaveBeenCalledWith({ queryKey: ['visits'] })
  expect(invalidate).toHaveBeenCalledWith({ queryKey: ['visits-statistics'] })
})

it('offers no visit creation while the workspace is read-only', async () => {
  vi.mocked(api.get).mockImplementation(routes({ '/businesses/me': null,
    '/subscriptions/access': { crm_mode: 'read_only', trial_end: null, read_only_until: null, can_export: false, can_use_ai: false,
      can_manage_billing: true, checkout_available: true, pilot_mode: false, reason: null } }))
  renderLayout()
  expect(await screen.findByRole('heading', { name: 'Clients screen' })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'New Visit' })).not.toBeInTheDocument()
})

it.each([['edit', true], ['view', false]])('shows the inbox to staff whose clients level is %s: %s', async (level, shown) => {
  signIn({ id: 6, role: 'employee', employer_id: 9 })
  vi.mocked(api.get).mockImplementation(routes({ '/businesses/me': null,
    '/businesses/me/roles/mine': { role: null, sections: { clients: level }, hide_contacts: false, hide_amounts: false } }))
  renderLayout()
  const nav = await screen.findByRole('navigation', { name: 'PRIMARY' })
  if (shown) expect(await within(nav).findByRole('link', { name: 'Inbox' })).toBeInTheDocument()
  else {
    await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
    expect(within(nav).queryByRole('link', { name: 'Inbox' })).not.toBeInTheDocument()
  }
})

it.each([
  ['custom:3', 'edit', true], ['admin', 'view', true], ['custom:4', 'none', false], [null, 'edit', false],
])('W60: questionnaires in the menu for a staff role %s with settings %s: %s', async (role, level, shown) => {
  signIn({ id: 6, role: 'employee', employer_id: 9 })
  vi.mocked(api.get).mockImplementation(routes({ '/businesses/me': null,
    '/businesses/me/roles/mine': { role, sections: { settings: level }, hide_contacts: false, hide_amounts: false } }))
  renderLayout()
  await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
  if (shown) expect(await screen.findByRole('link', { name: 'Questionnaires' })).toBeInTheDocument()
  else {
    await screen.findByRole('navigation', { name: 'PRIMARY' })
    expect(screen.queryByRole('link', { name: 'Questionnaires' })).not.toBeInTheDocument()
  }
})

it.each([
  ['custom:3', 'edit', true], ['readonly', 'view', true], ['custom:4', 'none', false], [null, 'edit', false],
])('W61: the waitlist in the menu for a staff role %s with visits %s: %s', async (role, level, shown) => {
  signIn({ id: 6, role: 'employee', employer_id: 9 })
  vi.mocked(api.get).mockImplementation(routes({ '/businesses/me': null,
    '/businesses/me/roles/mine': { role, sections: { visits: level }, hide_contacts: false, hide_amounts: false } }))
  renderLayout()
  await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
  if (shown) expect(await screen.findByRole('link', { name: 'Waitlist' })).toBeInTheDocument()
  else {
    await screen.findByRole('navigation', { name: 'PRIMARY' })
    expect(screen.queryByRole('link', { name: 'Waitlist' })).not.toBeInTheDocument()
  }
})

it.each([
  ['custom:3', 'view', true], ['accountant', 'view', true], ['master', 'none', false], [null, 'view', false],
])('W62: visit ratings in the menu for a staff role %s with reports %s: %s', async (role, level, shown) => {
  signIn({ id: 6, role: 'employee', employer_id: 9 })
  vi.mocked(api.get).mockImplementation(routes({ '/businesses/me': null,
    '/businesses/me/roles/mine': { role, sections: { reports: level }, hide_contacts: false, hide_amounts: false } }))
  renderLayout()
  await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
  if (shown) expect(await screen.findByRole('link', { name: 'Visit ratings' })).toBeInTheDocument()
  else {
    await screen.findByRole('navigation', { name: 'PRIMARY' })
    expect(screen.queryByRole('link', { name: 'Visit ratings' })).not.toBeInTheDocument()
  }
})
