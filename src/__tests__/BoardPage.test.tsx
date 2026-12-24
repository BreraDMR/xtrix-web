import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BoardPage from '../pages/board/BoardPage'
import { dropIndex, filterTasks, moveTask, type BoardTask } from '../pages/board/board'

function task(id: number, status: BoardTask['status'], position: number, extra: Partial<BoardTask> = {}): BoardTask {
  return {
    id, number: id, title: `Task ${id}`, details: '', assignee: 'damir', date: null, status, topic: 'backend',
    position, comments_count: 0, ...extra,
  }
}

const titles = (tasks: BoardTask[], status: BoardTask['status']) =>
  tasks.filter(t => t.status === status).sort((a, b) => a.position - b.position).map(t => t.title)

describe('board logic', () => {
  it('moves a card to another column at the dropped place and renumbers both columns', () => {
    const tasks = [task(1, 'todo', 0), task(2, 'todo', 1), task(3, 'todo', 2), task(4, 'done', 0)]
    const moved = moveTask(tasks, 2, 'done', 0)
    expect(titles(moved, 'todo')).toEqual(['Task 1', 'Task 3'])
    expect(titles(moved, 'done')).toEqual(['Task 2', 'Task 4'])
    expect(moved.find(t => t.id === 3)?.position).toBe(1)
  })

  it('reorders inside a column', () => {
    const tasks = [task(1, 'todo', 0), task(2, 'todo', 1), task(3, 'todo', 2)]
    expect(titles(moveTask(tasks, 3, 'todo', 0), 'todo')).toEqual(['Task 3', 'Task 1', 'Task 2'])
  })

  it('maps a drop in a filtered column onto the whole column', () => {
    // whole column a b c d, only b and d are visible; dropping x before d lands right before d
    expect(dropIndex([1, 2, 3, 4], [2, 4], 1)).toBe(3)
    expect(dropIndex([1, 2, 3, 4], [2, 4], 0)).toBe(1)
    expect(dropIndex([1, 2, 3, 4], [2, 4], 2)).toBe(4)
    expect(dropIndex([], [], 0)).toBe(0)
  })

  it('filters by mine, topic and text including the XT number', () => {
    const tasks = [
      task(1, 'todo', 0, { assignee: 'alex', topic: 'web', title: 'Header' }),
      task(2, 'todo', 1, { title: 'Payroll', details: 'Bonus rules', topic: 'money' }),
      task(123, 'done', 0, { title: 'Old one' }),
    ]
    expect(filterTasks(tasks, { mine: true, me: 'damir', topic: '', query: '' }).map(t => t.id)).toEqual([2, 123])
    expect(filterTasks(tasks, { mine: false, me: 'damir', topic: 'web', query: '' }).map(t => t.id)).toEqual([1])
    expect(filterTasks(tasks, { mine: false, me: 'damir', topic: '', query: 'bonus' }).map(t => t.id)).toEqual([2])
    expect(filterTasks(tasks, { mine: false, me: 'damir', topic: '', query: 'xt-123' }).map(t => t.id)).toEqual([123])
  })
})

describe('BoardPage', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('asks to sign in without a board token', () => {
    render(<BoardPage />)
    expect(screen.getByRole('button', { name: 'Войти' })).toBeInTheDocument()
  })

  it('shows only my cards when asked and remembers it', async () => {
    localStorage.setItem('xtrix-board', JSON.stringify({ token: 't', username: 'damir' }))
    const tasks = [
      task(1, 'todo', 0, { title: 'Mine' }),
      task(2, 'todo', 1, { title: 'Alex card', assignee: 'alex' }),
    ]
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({ tasks }), { status: 200 }))
    render(<BoardPage />)
    const todo = await screen.findByRole('region', { name: /To Do/ })
    expect(await within(todo).findByText('Alex card')).toBeInTheDocument()
    expect(within(todo).getByText('XT-1')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Только мои' }))
    expect(within(todo).queryByText('Alex card')).not.toBeInTheDocument()
    expect(within(todo).getByText('Mine')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem('xtrix-board-filters') || '{}').mine).toBe(true)
  })

  it('shows the last 50 done cards and more on request', async () => {
    localStorage.setItem('xtrix-board', JSON.stringify({ token: 't', username: 'damir' }))
    const tasks = Array.from({ length: 60 }, (_, i) => task(i + 1, 'done', i))
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({ tasks }), { status: 200 }))
    render(<BoardPage />)
    const done = await screen.findByRole('region', { name: /Done/ })
    await within(done).findByText('Task 1')
    expect(within(done).queryByText('Task 51')).not.toBeInTheDocument()
    await userEvent.click(within(done).getByRole('button', { name: /Показать ещё/ }))
    expect(within(done).getByText('Task 60')).toBeInTheDocument()
  })
})
