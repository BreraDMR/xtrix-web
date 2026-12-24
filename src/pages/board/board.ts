import type { components } from '../../api/schema'
import { API_BASE_URL } from '../../api/baseUrl'

export type BoardTask = components['schemas']['BoardTask']
export type BoardComment = components['schemas']['BoardComment']
export type Status = BoardTask['status']
export type Topic = BoardTask['topic']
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

export const DONE_PAGE = 50

export type Filters = { mine: boolean; me: Who; topic: Topic | ''; query: string }

export function sortedColumn(tasks: BoardTask[], status: Status): BoardTask[] {
  return tasks.filter(t => t.status === status).sort((a, b) => a.position - b.position || a.id - b.id)
}

export function filterTasks(tasks: BoardTask[], { mine, me, topic, query }: Filters): BoardTask[] {
  const words = query.trim().toLowerCase()
  return tasks.filter(t => {
    if (mine && t.assignee !== me) return false
    if (topic && t.topic !== topic) return false
    if (!words) return true
    const number = words.replace(/^xt-?/, '')
    if (/^\d+$/.test(number) && String(t.number) === number) return true
    return `xt-${t.number} ${t.title} ${t.details}`.toLowerCase().includes(words)
  })
}

// index in the whole column (without the dragged card) for a drop at `visibleIndex` among the visible ones
export function dropIndex(fullIds: number[], visibleIds: number[], visibleIndex: number): number {
  if (visibleIndex < visibleIds.length) return fullIds.indexOf(visibleIds[visibleIndex])
  if (!visibleIds.length) return fullIds.length
  return fullIds.indexOf(visibleIds[visibleIds.length - 1]) + 1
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
