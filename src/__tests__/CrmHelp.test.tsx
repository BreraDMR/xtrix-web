import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import Layout from '../components/Layout'
import api from '../api/client'
import translations from '../i18n/translations'
import { HELP_TOPICS, topicFor } from '../help/topics'
import { useLocaleStore } from '../store/localeStore'
import { renderWithProviders, resetStores, routes, signIn } from '../test/render'

vi.mock('../api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../api/client')>()),
  default: { get: vi.fn(), post: vi.fn() },
}))

const originalShow = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'showModal')
Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { configurable: true, value: function(this: HTMLDialogElement) { this.open = true } })
afterAll(() => {
  if (originalShow) Object.defineProperty(HTMLDialogElement.prototype, 'showModal', originalShow)
  else Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
})

function renderAt(path: string) {
  return renderWithProviders(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/app" element={<Layout />}>
          <Route index element={<h1>Dashboard screen</h1>} />
          <Route path="calendar" element={<h1>Calendar screen</h1>} />
          <Route path="employees/:id/salary" element={<h1>Salary screen</h1>} />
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

describe('help inside the CRM', () => {
  it('opens on the answer for the screen it was opened from', async () => {
    renderAt('/app/calendar')
    await userEvent.click(screen.getByRole('button', { name: 'Help' }))
    const panel = screen.getByRole('dialog', { name: 'Help' })
    const here = within(panel).getByRole('region', { name: 'On this page' })
    expect(here).toHaveTextContent('Calendar')
    expect(here).toHaveTextContent(/drag/i)
    // the other sections are there too, folded
    expect(within(panel).getByText('Payments').closest('details')).not.toHaveAttribute('open')
  })

  it('finds an answer by a word from its text, whatever the case and accents', async () => {
    renderAt('/app')
    await userEvent.click(screen.getByRole('button', { name: 'Help' }))
    const panel = screen.getByRole('dialog', { name: 'Help' })
    const search = within(panel).getByRole('searchbox', { name: 'Search help' })
    await userEvent.type(search, 'STOCK')
    expect(within(panel).getByText('Products')).toBeInTheDocument()
    expect(within(panel).queryByText('Calendar')).not.toBeInTheDocument()

    act(() => useLocaleStore.setState({ locale: 'cs' }))
    await userEvent.clear(search)
    await userEvent.type(search, 'zasoby')
    expect(within(panel).getByText('Produkty')).toBeInTheDocument()

    await userEvent.clear(search)
    await userEvent.type(search, 'qqqzzz')
    expect(within(panel).getByText('Nic jsme nenašli. Zkuste jiné slovo.')).toBeInTheDocument()
  })

  it('belongs a deeper address to its section', () => {
    expect(topicFor('/app/employees/7/salary')?.path).toBe('/app/employees')
    expect(topicFor('/app/')?.path).toBe('/app')
    expect(topicFor('/app/calendar')?.path).toBe('/app/calendar')
    expect(topicFor('/app/unknown')).toBeUndefined()
  })

  it('has every answer in every language', () => {
    const table = translations as unknown as Record<string, Record<string, string>>
    for (const topic of HELP_TOPICS) {
      for (const locale of ['en', 'ru', 'cs', 'pl', 'de']) {
        expect(table[topic.title]?.[locale], `${topic.title}/${locale}`).toBeTruthy()
        expect(table[topic.body]?.[locale]?.length, `${topic.body}/${locale}`).toBeGreaterThan(40)
      }
    }
  })
})
