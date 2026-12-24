import type { components } from '../../api/schema'
import { API_BASE_URL } from '../../api/baseUrl'

export type BoardTask = components['schemas']['BoardTask']
export type BoardComment = components['schemas']['BoardComment']
export type Status = BoardTask['status']
export type BoardEvent = components['schemas']['BoardEvent']
export type Topic = NonNullable<BoardTask['topic']>
export type Priority = BoardTask['priority']
export type Author = BoardComment['author']
export type Who = NonNullable<BoardTask['assignee']>

export const COLUMNS: { id: Status; title: string }[] = [
  { id: 'todo', title: 'To Do' },
  { id: 'in_progress', title: 'In Progress' },
  { id: 'in_testing', title: 'In Testing' },
  { id: 'ready_to_release', title: 'Ready to Release' },
  { id: 'release', title: 'Release' },
  { id: 'done', title: 'Done' },
]

// theme tokens, so the labels follow the light and dark theme
export const TOPICS: { id: Topic; label: string; color: string }[] = [
  { id: 'backend', label: 'Бэкенд', color: 'var(--chart-1)' },
  { id: 'web', label: 'Сайт и CRM', color: 'var(--chart-2)' },
  { id: 'app', label: 'Приложение', color: 'var(--chart-3)' },
  { id: 'comms', label: 'Коммуникации', color: 'var(--chart-5)' },
  { id: 'ai', label: 'ИИ', color: 'var(--chart-4)' },
  { id: 'money', label: 'Деньги и оплата', color: 'var(--tint-green-ink)' },
  { id: 'legal', label: 'Юридическое', color: 'var(--tint-red-ink)' },
  { id: 'infra', label: 'Сервер и релизы', color: 'var(--workspace-muted)' },
  { id: 'business', label: 'Бизнес и регистрации', color: 'var(--tint-pink-ink)' },
]

export const PEOPLE: { id: Who; name: string }[] = [
  { id: 'damir', name: 'Дамир' },
  { id: 'alex', name: 'Алекс' },
]

// the duty agent signs moves and comments but is never an assignee
export const AUTHORS: { id: Author; name: string }[] = [...PEOPLE, { id: 'dezhurny', name: 'Дежурный' }]

export const PRIORITIES: { id: Priority; label: string; mark: string; color: string }[] = [
  { id: 'rush', label: 'Раш', mark: '⇈', color: 'var(--tint-red-ink)' },
  { id: 'high', label: 'Высокий', mark: '↑', color: 'var(--tint-amber-ink)' },
  { id: 'medium', label: 'Средний', mark: '=', color: 'var(--workspace-muted)' },
  { id: 'low', label: 'Низкий', mark: '↓', color: 'var(--tint-blue-ink)' },
]

export const DONE_PAGE = 50

export type Order = 'priority' | 'manual'
export type Filters = { who: Who | ''; topic: Topic | 'none' | ''; query: string }

export function sortedColumn(tasks: BoardTask[], status: Status): BoardTask[] {
  return tasks.filter(t => t.status === status).sort((a, b) => a.position - b.position || a.id - b.id)
}

// cards of one band keep the order people dragged them into; rush is above everything in both orders
function band(task: BoardTask, order: Order): number {
  if (task.status === 'done') return 0
  const rank = PRIORITIES.findIndex(p => p.id === task.priority)
  return order === 'priority' ? rank : Math.min(rank, 1)
}

export function shownColumn(tasks: BoardTask[], status: Status, order: Order): BoardTask[] {
  return sortedColumn(tasks, status).sort((a, b) => band(a, order) - band(b, order))
}

export function filterTasks(tasks: BoardTask[], { who, topic, query }: Filters): BoardTask[] {
  const words = query.trim().toLowerCase()
  return tasks.filter(t => {
    if (who && t.assignee !== who) return false
    if (topic && (t.topic ?? 'none') !== topic) return false
    if (!words) return true
    const number = words.replace(/^xt-?/, '')
    if (/^\d+$/.test(number) && String(t.number) === number) return true
    return `xt-${t.number} ${t.title} ${t.details}`.toLowerCase().includes(words)
  })
}

// Index in the whole column for a drop at `index` among the shown cards, both without the dragged card.
// Only neighbours of the same band count: the others stand where they do because of their priority.
export function dropIndex(full: BoardTask[], shown: BoardTask[], index: number, card: BoardTask, order: Order): number {
  const place = band({ ...card, status: full[0]?.status ?? card.status }, order)
  const near = (t: BoardTask) => band(t, order) === place
  const after = shown.slice(index).find(near)
  if (after) return full.indexOf(after)
  const before = shown.slice(0, index).filter(near).pop()
  return before ? full.indexOf(before) + 1 : full.length
}

export function moveTask(tasks: BoardTask[], id: number, status: Status, index: number): BoardTask[] {
  const card = tasks.find(t => t.id === id)
  if (!card) return tasks
  const positions = new Map<number, [Status, number]>()
  const from = sortedColumn(tasks, card.status).filter(t => t.id !== id)
  const to = card.status === status ? from : sortedColumn(tasks, status).filter(t => t.id !== id)
  to.splice(Math.min(index, to.length), 0, card)
  from.forEach((t, i) => positions.set(t.id, [t.status, i]))
  to.forEach((t, i) => positions.set(t.id, [status, i]))
  return tasks.map(t => {
    const place = positions.get(t.id)
    return place ? { ...t, status: place[0], position: place[1] } : t
  })
}

export class SignedOut extends Error {}

export async function boardFetch<T>(path: string, token: string | null, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}/board${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  })
  if (response.status === 401) throw new SignedOut()
  if (!response.ok) throw new Error(`Ошибка ${response.status}`)
  return response.json() as Promise<T>
}
