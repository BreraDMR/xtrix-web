import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Layout from '../components/Layout'
import Inventory from '../pages/Inventory'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// W52: a role whose "stock" section is open shows the products to staff; "edit" lets them keep the stock
vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}))
afterEach(() => { document.body.style.overflow = '' })

const mine = (role: string | null, stock: string) =>
  ({ role, sections: { stock, visits: 'view' }, hide_contacts: false, hide_amounts: false })

function mockApi(permissions: ReturnType<typeof mine>) {
  vi.mocked(api.get).mockImplementation(routes({
    '/businesses/me': { id: 1, name: 'Alpha', currency: 'EUR', timezone: 'Europe/Prague' },
    '/businesses/me/roles/mine': permissions,
    '/products/?': [{ id: 3, name: 'Shampoo', unit: 'pcs', quantity: 10, min_quantity: 1 }],
    '/stock/locations': [],
    '/stock/movements': [],
    '/stock/sales': [{ id: 9, product_id: 3, quantity: 1, total: 20, currency: 'EUR', sold_at: '2026-12-20T10:00:00Z',
      voided: false }],
  }))
}

beforeEach(() => {
  vi.resetAllMocks()
  resetStores()
  signIn({ id: 60, role: 'employee', employer_id: 1 })
})

it.each([['admin', 'edit', true], ['custom:4', 'view', true], [null, 'view', false], ['accountant', 'none', false]])(
  'shows Products in the menu for role %s with stock %s: %s', async (role, stock, shown) => {
    mockApi(mine(role, stock))
    renderWithProviders(
      <MemoryRouter initialEntries={['/app/clients']}>
        <Routes><Route path="/app" element={<Layout />}><Route path="clients" element={<h1>Clients screen</h1>} /></Route></Routes>
      </MemoryRouter>, { router: false })
    const nav = await screen.findByRole('navigation', { name: 'PRIMARY' })
    if (shown) expect(await within(nav).findByRole('link', { name: 'Products' })).toBeInTheDocument()
    else {
      await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
      expect(within(nav).queryByRole('link', { name: 'Products' })).not.toBeInTheDocument()
    }
  })

it('lets "stock: edit" add products and locations and void a sale', async () => {
  mockApi(mine('admin', 'edit'))
  renderWithProviders(<Inventory />)
  expect(await screen.findByRole('button', { name: /add product/i })).toBeInTheDocument()
  expect(await screen.findByLabelText('New location')).toBeInTheDocument()
  expect(await screen.findByRole('button', { name: 'Void' })).toBeInTheDocument()
  // crediting a sale to a master reads the staff list - the owner's
  expect(api.get).not.toHaveBeenCalledWith('/employees/', expect.anything())
})

it('keeps "stock: view" read only', async () => {
  mockApi(mine('custom:4', 'view'))
  renderWithProviders(<Inventory />)
  expect((await screen.findAllByText('Shampoo')).length).toBeGreaterThan(0)
  await vi.waitFor(() => expect(api.get).toHaveBeenCalledWith('/businesses/me/roles/mine', expect.anything()))
  expect(screen.queryByRole('button', { name: /add product/i })).not.toBeInTheDocument()
  expect(screen.queryByLabelText('New location')).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Void' })).not.toBeInTheDocument()
})
