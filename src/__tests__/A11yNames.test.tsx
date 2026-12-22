import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import api from '../api/client'
import ConversationList from '../components/assistant/ConversationList'
import Calendar from '../components/Calendar'
import EditEmployeeSalaryModal from '../components/EditEmployeeSalaryModal'
import SpecialistTypeSelector from '../components/SpecialistTypeSelector'
import ActionMenu from '../ui/ActionMenu'
import { useLocaleStore } from '../store/localeStore'
import { renderWithProviders, routes } from '../test/render'

vi.mock('../api/client', () => ({ default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() } }))

// Every control has a name a screen reader can say, and everything a mouse can open, a keyboard can too (W11).
describe('accessible names and keyboard reach', () => {
  beforeEach(() => {
    vi.mocked(api.get).mockImplementation(routes({
      '/specialist-profiles/types': { categories: { hair: { name: 'Hair', types: ['hairdresser'] } } },
    }))
    useLocaleStore.setState({ locale: 'en' })
  })

  it('lets the keyboard open a conversation from the list', async () => {
    const onSelect = vi.fn()
    render(<ConversationList conversations={[
      { id: 'c1', title: 'First Chat', created_at: '2026-10-20T10:00:00Z', updated_at: '2026-10-20T10:00:00Z', archived_at: null },
      { id: 'c2', title: 'Second Chat', created_at: '2026-10-20T11:00:00Z', updated_at: '2026-10-20T11:00:00Z', archived_at: null },
    ]} activeId="c1" onSelect={onSelect} onNewChat={vi.fn()} onRename={vi.fn()} onArchive={vi.fn()} />)
    const second = screen.getByRole('button', { name: 'Second Chat' })
    second.focus()
    await userEvent.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledWith('c2')
    expect(screen.getByRole('button', { name: 'First Chat' })).toHaveAttribute('aria-current', 'true')
  })

  it('names the rename field of a conversation', async () => {
    render(<ConversationList conversations={[
      { id: 'c1', title: 'First Chat', created_at: '2026-10-20T10:00:00Z', updated_at: '2026-10-20T10:00:00Z', archived_at: null },
    ]} activeId="c1" onSelect={vi.fn()} onNewChat={vi.fn()} onRename={vi.fn()} onArchive={vi.fn()} />)
    await userEvent.click(screen.getByRole('button', { name: /rename/i }))
    expect(screen.getByRole('textbox', { name: /rename/i })).toHaveValue('First Chat')
  })

  it('opens a day of the month calendar from the keyboard', async () => {
    renderWithProviders(<Calendar visits={[]} onRefresh={vi.fn()} month={new Date(2026, 9, 1)} />)
    const day = screen.getByRole('button', { name: /15 October 2026/ })
    expect(day).toHaveAttribute('aria-pressed', 'false')
    day.focus()
    await userEvent.keyboard('{Enter}')
    // the day opens the new visit form in place of the grid; back on the grid the day stays chosen
    await userEvent.click(await screen.findByRole('button', { name: /Back to calendar/i }))
    expect(screen.getByRole('button', { name: /15 October 2026/ })).toHaveAttribute('aria-pressed', 'true')
  })

  it('names the close button of the salary editor', () => {
    renderWithProviders(<EditEmployeeSalaryModal isOpen onClose={vi.fn()} employeeId={7} currentBaseSalary={1000} currentCommissionPercentage={10} />)
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument()
  })

  it('ties the specialist type label to its select', async () => {
    renderWithProviders(<>
      <label htmlFor="specialist_type">Specialist type</label>
      <SpecialistTypeSelector onChange={vi.fn()} />
    </>)
    await waitFor(() => expect(screen.getByLabelText('Specialist type').tagName).toBe('SELECT'))
  })

  it('keeps the focus ring on menu items', async () => {
    render(<ActionMenu label="Actions" items={[{ key: 'edit', label: 'Edit', onSelect: vi.fn() }]} />)
    await userEvent.click(screen.getByRole('button', { name: 'Actions' }))
    expect(screen.getByRole('menuitem', { name: 'Edit' }).className).not.toMatch(/(^|\s)focus:outline-none(\s|$)/)
  })
})
