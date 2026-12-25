import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BoardPage from '../pages/board/BoardPage'
import { dropIndex, filterTasks, heldBy, moveTask, readNumbers, shownColumn, waitingFor, waitsFor, type BoardTask } from '../pages/board/board'

function task(id: number, status: BoardTask['status'], position: number, extra: Partial<BoardTask> = {}): BoardTask {
  return {
    id, number: id, title: `Task ${id}`, details: '', assignee: 'damir', date: null, status, topic: 'backend',
    priority: 'medium', created_by: null, position, comments_count: 0, waits_for: [], ...extra,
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

  it('keeps rush on top in both orders and sorts the rest by priority or by hand', () => {
    const tasks = [
      task(1, 'todo', 0, { priority: 'low' }), task(2, 'todo', 1), task(3, 'todo', 2, { priority: 'high' }),
      task(4, 'todo', 3, { priority: 'rush' }),
    ]
    expect(shownColumn(tasks, 'todo', 'priority').map(t => t.id)).toEqual([4, 3, 2, 1])
    expect(shownColumn(tasks, 'todo', 'manual').map(t => t.id)).toEqual([4, 1, 2, 3])
  })

  it('leaves finished work in the order it was finished', () => {
    const tasks = [task(1, 'done', 0, { priority: 'low' }), task(2, 'done', 1, { priority: 'rush' })]
    expect(shownColumn(tasks, 'done', 'priority').map(t => t.id)).toEqual([1, 2])
  })

  it('maps a drop in a filtered column onto the whole column', () => {
    // whole column a b c d, only b and d are visible; dropping x before d lands right before d
    const full = [1, 2, 3, 4].map((id, i) => task(id, 'todo', i))
    const card = task(9, 'done', 0)
    const seen = [full[1], full[3]]
    expect(dropIndex(full, seen, 1, card, 'manual')).toBe(3)
    expect(dropIndex(full, seen, 0, card, 'manual')).toBe(1)
    expect(dropIndex(full, seen, 2, card, 'manual')).toBe(4)
    expect(dropIndex([], [], 0, card, 'manual')).toBe(0)
  })

  it('places a card among its own priority when the column is sorted by it', () => {
    // by hand: low, medium a, medium b; shown: medium a, medium b, low
    const low = task(1, 'todo', 0, { priority: 'low' })
    const a = task(2, 'todo', 1)
    const b = task(3, 'todo', 2)
    const card = task(9, 'done', 0)
    expect(dropIndex([low, a, b], [a, b, low], 1, card, 'priority')).toBe(2)
    expect(dropIndex([low, a, b], [a, b, low], 2, card, 'priority')).toBe(3)
    // dropped below everything it still goes after the last medium, not after low
    expect(dropIndex([low, a, b], [a, b, low], 3, card, 'priority')).toBe(3)
  })

  it('filters by owner, topic and text including the XT number', () => {
    const tasks = [
      task(1, 'todo', 0, { assignee: 'alex', topic: 'web', title: 'Header' }),
      task(2, 'todo', 1, { title: 'Payroll', details: 'Bonus rules', topic: 'money' }),
      task(123, 'done', 0, { title: 'Old one' }),
      task(5, 'todo', 2, { topic: null, title: 'Bare', assignee: 'alex' }),
    ]
    expect(filterTasks(tasks, { who: 'damir', topic: '', query: '' }).map(t => t.id)).toEqual([2, 123])
    expect(filterTasks(tasks, { who: '', topic: 'web', query: '' }).map(t => t.id)).toEqual([1])
    expect(filterTasks(tasks, { who: '', topic: '', query: 'bonus' }).map(t => t.id)).toEqual([2])
    expect(filterTasks(tasks, { who: '', topic: '', query: 'xt-123' }).map(t => t.id)).toEqual([123])
    expect(filterTasks(tasks, { who: '', topic: 'none', query: '' }).map(t => t.id)).toEqual([5])
  })
})

describe('linked cards', () => {
  const law = task(8, 'todo', 0, { assignee: 'alex', title: 'Law' })
  const bank = task(9, 'done', 0, { assignee: 'alex' })
  const invoices = task(98, 'todo', 1, { waits_for: [8, 9] })
  const pages = task(5, 'todo', 2, { assignee: 'alex', waits_for: [8] })
  const all = [law, bank, invoices, pages]

  it('counts only unfinished cards on both ends', () => {
    expect(waitsFor(all, invoices).map(t => t.number)).toEqual([8])
    expect(heldBy(all, law).map(t => t.number)).toEqual([98, 5])
    expect(heldBy(all, bank)).toEqual([])
    expect(waitsFor(all, { ...invoices, status: 'done' })).toEqual([])
  })

  it('a card in Release is on production, so it holds nobody back (XT-1211)', () => {
    const released = [{ ...law, status: 'release' as const }, bank, invoices, pages]
    expect(waitsFor(released, invoices)).toEqual([])
    expect(heldBy(released, released[0])).toEqual([])
    expect(waitingFor(released, 'alex')).toEqual([])
    expect(waitsFor(all, { ...invoices, status: 'release' })).toEqual([])
  })

  it('tells each person who else waits for them, not their own cards', () => {
    expect(waitingFor(all, 'alex').map(r => [r.mine.number, r.others.map(t => t.number)])).toEqual([[8, [98]]])
    expect(waitingFor(all, 'damir')).toEqual([])
    const back = [...all, task(3, 'todo', 3, { assignee: 'alex', waits_for: [98] })]
    expect(waitingFor(back, 'damir').map(r => r.mine.number)).toEqual([98])
  })

  it('reads plain numbers and explains what is wrong', () => {
    expect(readNumbers('8, XT-9 8', all, null)).toEqual({ numbers: [8, 9], error: '' })
    expect(readNumbers('', all, invoices)).toEqual({ numbers: [], error: '' })
    expect(readNumbers('abc', all, null).error).toContain('abc')
    expect(readNumbers('777', all, null).error).toBe('Карточки XT-777 нет')
    expect(readNumbers('98', all, invoices).error).toContain('саму себя')
    expect(readNumbers('98', all, law).error).toContain('круг')
  })

  it('shows who waits, opens the card from there and saves typed numbers', async () => {
    localStorage.clear()
    localStorage.setItem('xtrix-board', JSON.stringify({ token: 't', username: 'alex' }))
    const fetched = vi.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
      const path = String(url)
      const body = path.endsWith('/comments') ? { comments: [] } : path.endsWith('/history') ? { events: [] }
        : path.endsWith('/people') ? { photos: {} } : init?.method === 'PATCH' ? invoices : { tasks: all }
      return new Response(JSON.stringify(body), { status: 200 })
    })
    render(<BoardPage />)
    const block = await screen.findByRole('list', { name: 'Тебя ждут' })
    expect(block).toHaveTextContent('XT-98 Дамира ждёт твою XT-8 · Law')
    // the block follows the picked person; nobody waits for Damir here
    await userEvent.click(screen.getByRole('button', { name: 'Дамир' }))
    expect(screen.queryByText(/ждут \(/)).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Все' }))
    await userEvent.click(within(screen.getByRole('list', { name: 'Тебя ждут' })).getByRole('button', { name: 'XT-98' }))
    const field = await screen.findByLabelText('Ждёт таск:')
    expect(field).toHaveValue('8, 9')
    await userEvent.clear(field)
    await userEvent.type(field, '777')
    expect(screen.getByRole('button', { name: 'Сохранить' })).toBeDisabled()
    await userEvent.clear(field)
    await userEvent.type(field, '9 5')
    await userEvent.click(screen.getByRole('button', { name: 'Сохранить' }))
    const patch = fetched.mock.calls.find(c => c[1]?.method === 'PATCH')
    expect(JSON.parse(String(patch?.[1]?.body)).waits_for).toEqual([9, 5])
  })
})

it('names the other person when their circle is picked', async () => {
  localStorage.clear()
  vi.restoreAllMocks()
  localStorage.setItem('xtrix-board', JSON.stringify({ token: 't', username: 'damir' }))
  const tasks = [task(8, 'todo', 0, { assignee: 'alex', title: 'Law' }), task(98, 'todo', 1, { waits_for: [8] })]
  vi.spyOn(globalThis, 'fetch').mockImplementation(async url =>
    new Response(JSON.stringify(String(url).endsWith('/people') ? { photos: {} } : { tasks }), { status: 200 }))
  render(<BoardPage />)
  await screen.findByText('Law')
  expect(screen.queryByRole('list', { name: 'Алекса ждут' })).not.toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Алекс' }))
  expect(screen.getByRole('list', { name: 'Алекса ждут' })).toHaveTextContent('XT-98 (твоя) ждёт XT-8 · Law')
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

  it('takes a typed login, there is no list of people to pick from', async () => {
    const fetched = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{}', { status: 401 }))
    render(<BoardPage />)
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('Логин'), ' Alex ')
    await userEvent.type(screen.getByLabelText('Пароль'), 'secret')
    await userEvent.click(screen.getByRole('button', { name: 'Войти' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Неверный логин или пароль')
    expect(JSON.parse(String(fetched.mock.calls[0][1]?.body))).toEqual({ username: 'alex', password: 'secret' })
  })

  it('shows the cards of one person when asked and remembers it', async () => {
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
    await userEvent.click(screen.getByRole('button', { name: 'Дамир' }))
    expect(within(todo).queryByText('Alex card')).not.toBeInTheDocument()
    expect(within(todo).getByText('Mine')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem('xtrix-board-filters') || '{}').who).toBe('damir')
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

  it('shows the history of a card', async () => {
    localStorage.setItem('xtrix-board', JSON.stringify({ token: 't', username: 'damir' }))
    const events = [
      { id: 1, author: 'damir', created_at: '2026-12-24T20:00:00Z', field: 'created', old: null, new: null },
      { id: 2, author: 'dezhurny', created_at: '2026-12-24T21:00:00Z', field: 'status', old: 'todo', new: 'in_testing' },
    ]
    vi.spyOn(globalThis, 'fetch').mockImplementation(async url => new Response(JSON.stringify(
      String(url).endsWith('/history') ? { events } : String(url).endsWith('/comments') ? { comments: [] }
        : { tasks: [task(1, 'todo', 0, { title: 'Logged' })] }), { status: 200 }))
    render(<BoardPage />)
    await userEvent.click(await screen.findByText('Logged'))
    const history = await screen.findByRole('region', { name: 'История' })
    expect(await within(history).findByText(/колонка: To Do → In Testing/)).toBeInTheDocument()
    expect(within(history).getByText(/Дежурный/)).toBeInTheDocument()
  })

  it('puts the photos the board sends into the circles', async () => {
    localStorage.setItem('xtrix-board', JSON.stringify({ token: 't', username: 'damir' }))
    vi.spyOn(globalThis, 'fetch').mockImplementation(async url => new Response(JSON.stringify(
      String(url).endsWith('/people') ? { photos: { damir: 'data:image/jpeg;base64,AA==' } } : { tasks: [] }), { status: 200 }))
    render(<BoardPage />)
    const damir = screen.getByRole('button', { name: 'Дамир' })
    await vi.waitFor(() => expect(damir.querySelector('img')).toHaveAttribute('src', 'data:image/jpeg;base64,AA=='))
    expect(screen.getByRole('button', { name: 'Алекс' })).toHaveTextContent('А')
  })
})
