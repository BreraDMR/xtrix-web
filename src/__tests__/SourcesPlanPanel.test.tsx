import { beforeEach, expect, it, vi } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import api from '../api/client'
import SourcesPlanPanel from '../components/analytics/SourcesPlanPanel'
import { renderWithProviders, resetStores, signIn } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn() } }))

const plan = { month: '2030-05', currency: 'CZK', revenue_target: '10000', visits_target: 20, revenue_fact: '2500',
  visits_fact: 3, other_currency_visits: 1 }

beforeEach(() => {
  vi.clearAllMocks(); resetStores(); signIn({ id: 2, role: 'business_owner', business_id: 1 })
  vi.mocked(api.get).mockImplementation(async (url) => {
    if (url === '/analytics/plan') return { data: plan }
    if (url === '/analytics/sources') return { data: { rows: [
      { source: 'online', utm_source: 'instagram', utm_campaign: 'spring', visits: 4, completed: 3, lost: 1,
        revenue: [{ currency: 'CZK', amount: '1800', count: 3, requires_review: false }] },
      { source: null, utm_source: null, utm_campaign: null, visits: 2, completed: 2, lost: 0, revenue: [] },
    ] } }
    throw new Error(`unexpected ${url}`)
  })
})

it('shows the plan against the fact with the left-out currency', async () => {
  renderWithProviders(<SourcesPlanPanel month="2030-05" dateFrom="2030-05-01" dateTo="2030-05-31" />)
  const card = await screen.findByRole('region', { name: 'Plan and fact' })
  expect(await within(card).findByText('25%')).toBeInTheDocument()       // 2 500 of 10 000
  expect(within(card).getByText('15%')).toBeInTheDocument()              // 3 of 20 visits
  expect(within(card).getByText(/1 visit\(s\) in another currency/)).toBeInTheDocument()
})

it('saves the plan of the month', async () => {
  vi.mocked(api.put).mockResolvedValue({ data: plan })
  renderWithProviders(<SourcesPlanPanel month="2030-05" dateFrom="2030-05-01" dateTo="2030-05-31" />)
  const revenue = await screen.findByLabelText('Revenue plan')
  await userEvent.clear(revenue)
  await userEvent.type(revenue, '12000')
  await userEvent.clear(screen.getByLabelText('Visits plan'))
  await userEvent.type(screen.getByLabelText('Visits plan'), '25')
  await userEvent.click(screen.getByRole('button', { name: 'Save plan' }))
  await waitFor(() => expect(api.put).toHaveBeenCalledWith('/analytics/plan/2030-05',
    { revenue_target: '12000', visits_target: 25 }))
})

it('lists the sources with their campaign, and the unknown source', async () => {
  renderWithProviders(<SourcesPlanPanel month="2030-05" dateFrom="2030-05-01" dateTo="2030-05-31" />)
  const table = await screen.findByRole('table', { name: 'Where visits came from' })
  expect(await within(table).findByText('Online booking')).toBeInTheDocument()
  expect(within(table).getByText('instagram / spring')).toBeInTheDocument()
  expect(within(table).getByText('Unknown')).toBeInTheDocument()
  expect(api.get).toHaveBeenCalledWith('/analytics/sources', { params: { date_from: '2030-05-01', date_to: '2030-05-31' } })
})
