import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import WeeklyEditor from '../components/schedules/WeeklyEditor'
import api from '../api/client'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

// XT-1172: a day goes to the other days, the week to other masters, in one step
vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

const monday = { id: 1, specialist_id: 7, weekday: 0, start_time: '09:00:00', end_time: '18:00:00' }

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 7, role: 'business_owner' })
  vi.mocked(api.get).mockImplementation(routes({ '/schedules/work': [monday] }))
  vi.mocked(api.post).mockResolvedValue({ data: { copied: 4 } })
})

it('copies a day to the chosen weekdays', async () => {
  renderWithProviders(<WeeklyEditor specialistId={7} />)
  const card = (await screen.findByRole('heading', { name: 'Monday' })).closest('div')!.parentElement as HTMLElement
  await userEvent.click(within(card).getByRole('button', { name: 'Copy to…' }))
  const days = screen.getByRole('group', { name: 'Copy Monday to' })
  expect(within(days).queryByRole('checkbox', { name: 'Monday' })).not.toBeInTheDocument()
  await userEvent.click(within(days).getByRole('button', { name: 'Weekdays' }))
  expect(within(days).getByRole('checkbox', { name: 'Friday' })).toBeChecked()
  expect(within(days).getByRole('checkbox', { name: 'Saturday' })).not.toBeChecked()
  expect(screen.getByText(/replaces the hours of the chosen days/i)).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Copy' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/schedules/work/copy',
    { from_specialist_id: 7, from_weekday: 0, to_weekdays: [1, 2, 3, 4] }))
})

it('copies the whole week to other masters', async () => {
  renderWithProviders(<WeeklyEditor specialistId={7} others={[{ id: 8, name: 'Eva' }, { id: 9, name: 'Petr' }]} />)
  await userEvent.click(await screen.findByRole('button', { name: 'Copy the week to masters…' }))
  await userEvent.click(screen.getByRole('checkbox', { name: 'Petr' }))
  await userEvent.click(screen.getByRole('button', { name: 'Copy the week' }))
  await waitFor(() => expect(api.post).toHaveBeenCalledWith('/schedules/work/copy',
    { from_specialist_id: 7, to_specialist_ids: [9] }))
})

it('offers no copying in a read-only view', async () => {
  renderWithProviders(<WeeklyEditor specialistId={7} readOnly others={[{ id: 8, name: 'Eva' }]} />)
  await screen.findByRole('heading', { name: 'Monday' })
  expect(screen.queryByRole('button', { name: 'Copy to…' })).not.toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Copy the week to masters…' })).not.toBeInTheDocument()
})
