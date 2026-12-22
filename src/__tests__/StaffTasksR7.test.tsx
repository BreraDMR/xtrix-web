import { beforeEach, describe, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Tasks from '../pages/Tasks'
import ClientTaskBulk from '../components/clients/ClientTaskBulk'
import api from '../api/client'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() } }))

const task = (id: number, title: string, extra: Record<string, unknown> = {}) => ({
  id, title, status: 'open', assignee_id: 7, assignee_name: 'Eva Staff', client_id: null, client_name: null,
  due_at: null, created_by_id: 1, created_by_name: 'Olga Owner', created_at: '2026-12-22T10:00:00Z', completed_at: null, ...extra,
})
const page = (items: unknown[]) => ({ data: { items, total: items.length, page: 1, per_page: 50, pages: 1 } })
const staff = [{ id: 3, employee_user_id: 7, is_active: true, employee_user: { id: 7, full_name: 'Eva Staff' } }]

beforeEach(() => {
  vi.clearAllMocks()
  resetStores()
  vi.mocked(api.get).mockImplementation(async (url: string, config?: { params?: unknown }) => {
    if (url === '/employees/') return { data: staff }
    if (url === '/tasks/') return (config?.params as { scope?: string } | undefined)?.scope === 'all'
      ? page([task(1, 'Order dye'), task(2, 'Call Anna', { assignee_id: 1, assignee_name: 'Olga Owner', client_id: 5, client_name: 'Anna K' })])
      : page([task(2, 'Call Anna', { assignee_id: 1, assignee_name: 'Olga Owner', client_id: 5, client_name: 'Anna K' })])
    throw new Error(`unexpected ${url}`)
  })
  vi.mocked(api.post).mockResolvedValue({ data: task(9, 'New') })
  vi.mocked(api.patch).mockResolvedValue({ data: task(2, 'Call Anna', { status: 'done' }) })
})

describe('staff tasks (R7)', () => {
  it('shows my tasks and all tasks to the owner and gives a task to a master', async () => {
    signIn({ id: 1, role: 'business_owner', business_id: 1, full_name: 'Olga Owner' })
    renderWithProviders(<Tasks />)
    const mine = await screen.findByText('Call Anna')
    expect(within(mine.closest('li')!).getByRole('link', { name: 'Anna K' })).toHaveAttribute('href', '/app/clients/5')
    await userEvent.click(screen.getByRole('tab', { name: 'All tasks' }))
    expect(await screen.findByText('Order dye')).toBeInTheDocument()

    await userEvent.type(screen.getByLabelText('Task'), 'Clean the brushes')
    await userEvent.selectOptions(screen.getByLabelText('Assignee'), '7')
    await userEvent.click(screen.getByRole('button', { name: 'Add task' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/tasks/', expect.objectContaining({
      title: 'Clean the brushes', assignee_id: 7 })))
  })

  it('closes a task with its checkbox', async () => {
    signIn({ id: 1, role: 'business_owner', business_id: 1, full_name: 'Olga Owner' })
    renderWithProviders(<Tasks />)
    await userEvent.click(await screen.findByRole('checkbox', { name: 'Done: Call Anna' }))
    await waitFor(() => expect(api.patch).toHaveBeenCalledWith('/tasks/2', { status: 'done' }))
  })

  it('lets a master see only their tasks and give tasks to themselves', async () => {
    signIn({ id: 7, role: 'specialist', business_id: null, employer_id: 1, full_name: 'Eva Staff' })
    renderWithProviders(<Tasks />)
    await screen.findByText('Call Anna')
    expect(screen.queryByRole('tab', { name: 'All tasks' })).not.toBeInTheDocument()
    expect(screen.queryByLabelText('Assignee')).not.toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('Task'), 'Note to self')
    await userEvent.click(screen.getByRole('button', { name: 'Add task' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/tasks/', expect.objectContaining({
      title: 'Note to self', assignee_id: 7 })))
  })

  it('makes a task for each ticked client', async () => {
    signIn({ id: 1, role: 'business_owner', business_id: 1, full_name: 'Olga Owner' })
    vi.mocked(api.post).mockResolvedValue({ data: { created: 2 } })
    renderWithProviders(<ClientTaskBulk clientIds={[5, 6]} />)
    await userEvent.type(await screen.findByLabelText('Task for these clients'), 'Wish a happy new year')
    await userEvent.selectOptions(screen.getByLabelText('Assignee'), '7')
    await userEvent.click(screen.getByRole('button', { name: 'Create tasks' }))
    await waitFor(() => expect(api.post).toHaveBeenCalledWith('/tasks/for-clients', expect.objectContaining({
      client_ids: [5, 6], title: 'Wish a happy new year', assignee_id: 7 })))
    expect(await screen.findByText('Tasks created: 2')).toBeInTheDocument()
  })
})
