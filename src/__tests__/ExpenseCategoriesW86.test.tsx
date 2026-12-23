import { beforeEach, expect, it, vi } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import api from '../api/client'
import type { Schema } from '../api/types'
import ExpenseCategoriesCard from '../components/finance/ExpenseCategoriesCard'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

type Category = Schema<'ExpenseCategoryOut'>
const made = '2026-12-01T10:00:00Z'
const rent: Category = { id: 1, name: 'Rent', code: 'rent', type: 'fixed', color: '#3B82F6', is_active: true, is_system: true, business_id: null, created_at: made }
const training: Category = { id: 7, name: 'Training', code: null, type: 'variable', color: '#10B981', is_active: true, is_system: false, business_id: 3, created_at: made }
const oldRoom: Category = { id: 8, name: 'Second room', code: null, type: 'fixed', color: null, is_active: false, is_system: false, business_id: 3, created_at: made }
let active: Category[]
let hidden: Category[]

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 1, role: 'business_owner' })
  active = [rent, training]
  hidden = [oldRoom]
  vi.mocked(api.get).mockImplementation(async (url, config) => {
    if (url === '/expenses/categories') {
      return { data: (config as { params?: { is_active?: boolean } })?.params?.is_active === false ? hidden : active }
    }
    throw new Error(`unexpected ${url}`)
  })
})

it('lists system categories read-only and the salon ones with actions', async () => {
  renderWithProviders(<ExpenseCategoriesCard />)
  const system = await screen.findByRole('listitem', { name: 'Rent' })
  expect(within(system).queryByRole('button')).not.toBeInTheDocument()
  const own = screen.getByRole('listitem', { name: 'Training' })
  expect(within(own).getByRole('button', { name: 'Edit' })).toBeInTheDocument()
  expect(within(own).getByRole('button', { name: 'Hide' })).toBeInTheDocument()
  // hidden ones can come back; nothing is ever deleted
  expect(within(screen.getByRole('listitem', { name: 'Second room' })).getByRole('button', { name: 'Show again' })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Delete' })).not.toBeInTheDocument()
})

it('adds a salon category', async () => {
  vi.mocked(api.post).mockImplementation(async (_url, body) => {
    const next = { ...training, id: 9, ...(body as object) } as Category
    active = [...active, next]
    return { data: next }
  })
  renderWithProviders(<ExpenseCategoriesCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'New category' }))
  const save = screen.getByRole('button', { name: 'Save' })
  expect(save).toBeDisabled()
  await userEvent.type(screen.getByLabelText('Name'), '  Cosmetics  ')
  await userEvent.selectOptions(screen.getByLabelText('Type'), 'fixed')
  await userEvent.click(save)
  expect(api.post).toHaveBeenCalledWith('/expenses/categories', expect.objectContaining({ name: 'Cosmetics', type: 'fixed', color: expect.stringMatching(/^#[0-9A-Fa-f]{6}$/) }))
  expect(await screen.findByRole('listitem', { name: 'Cosmetics' })).toBeInTheDocument()
})

it('renames a salon category and hides it', async () => {
  let current = training
  vi.mocked(api.put).mockImplementation(async (_url, body) => {
    const changed = { ...current, ...(body as object) } as Category
    current = changed
    if (changed.is_active) active = [rent, changed]
    else { active = [rent]; hidden = [oldRoom, changed] }
    return { data: changed }
  })
  renderWithProviders(<ExpenseCategoriesCard />)
  const own = await screen.findByRole('listitem', { name: 'Training' })
  await userEvent.click(within(own).getByRole('button', { name: 'Edit' }))
  const name = screen.getByLabelText('Name')
  expect(name).toHaveValue('Training')
  await userEvent.clear(name)
  await userEvent.type(name, 'Courses')
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))
  expect(api.put).toHaveBeenCalledWith('/expenses/categories/7', { name: 'Courses', type: 'variable', color: '#10B981' })

  await userEvent.click(within(await screen.findByRole('listitem', { name: 'Courses' })).getByRole('button', { name: 'Hide' }))
  expect(api.put).toHaveBeenLastCalledWith('/expenses/categories/7', { is_active: false })
  expect(within(await screen.findByRole('listitem', { name: 'Courses' })).getByRole('button', { name: 'Show again' })).toBeInTheDocument()
})

it('shows the api refusal', async () => {
  vi.mocked(api.post).mockRejectedValue({ isAxiosError: true, response: { status: 400, data: { error: { message: 'Category already exists', status_code: 400 } } } })
  renderWithProviders(<ExpenseCategoriesCard />)
  await userEvent.click(await screen.findByRole('button', { name: 'New category' }))
  await userEvent.type(screen.getByLabelText('Name'), 'Training')
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Category already exists')
})
