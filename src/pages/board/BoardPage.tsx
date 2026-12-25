import { createContext, useCallback, useContext, useEffect, useMemo, useState, type FormEvent } from 'react'
import { DragDropContext, Draggable, Droppable, type DropResult } from '@hello-pangea/dnd'
import { LuMessageSquare, LuPlus } from 'react-icons/lu'
import Button from '../../ui/Button'
import Input from '../../ui/Input'
import Select from '../../ui/Select'
import Modal from '../../ui/Modal'
import {
  AUTHORS, COLUMNS, DONE_PAGE, PEOPLE, PRIORITIES, SignedOut, TOPICS, boardFetch, dropIndex, filterTasks, heldBy, moveTask,
  readNumbers, shownColumn, personOf, sortedColumn, waitingFor, waitsFor, type Author, type BoardComment, type BoardEvent, type BoardTask, type Filters, type Order,
  type Priority, type Status, type Topic, type Who,
} from './board'

// Internal page for the two developers: Russian only, its own login, nothing shared with the CRM session.
const SESSION_KEY = 'xtrix-board'
const FILTERS_KEY = 'xtrix-board-filters'

type Session = { token: string; username: Author }
type Saved = Pick<Filters, 'who' | 'topic'> & { order: Order }

function read<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null') as T | null
  } catch {
    return null
  }
}

const Photos = createContext<Partial<Record<Who, string>>>({})

const topicOf = (id: Topic) => TOPICS.find(t => t.id === id) ?? TOPICS[0]
const nameOf = (id: Author | null) => AUTHORS.find(p => p.id === id)?.name ?? 'Никто'

export default function BoardPage() {
  const [session, setSession] = useState<Session | null>(() => read<Session>(SESSION_KEY))
  const signOut = useCallback(() => {
    localStorage.removeItem(SESSION_KEY)
    setSession(null)
  }, [])
  if (!session) return <BoardLogin onSignedIn={next => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(next))
    setSession(next)
  }} />
  return <Board session={session} onSignOut={signOut} />
}

function BoardLogin({ onSignedIn }: { onSignedIn: (session: Session) => void }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      const result = await boardFetch<{ access_token: string; username: Author }>('/login', null, {
        method: 'POST', body: JSON.stringify({ username: username.trim().toLowerCase(), password }),
      })
      onSignedIn({ token: result.access_token, username: result.username })
    } catch (failure) {
      setError(failure instanceof SignedOut ? 'Неверный логин или пароль' : 'Не получилось войти, попробуйте ещё раз')
    } finally {
      setBusy(false)
    }
  }
  return <main className="grid min-h-dvh place-items-center bg-[var(--workspace-bg)] p-4 text-[var(--workspace-ink)]">
    <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-[var(--radius-sheet)] border border-[var(--workspace-card-border)] bg-[var(--workspace-panel)] p-6">
      <h1 className="text-xl font-semibold">Задачи Xtrix</h1>
      <label className="block space-y-1 text-sm">
        <span>Логин</span>
        <Input autoComplete="username" autoCapitalize="none" value={username} onChange={e => setUsername(e.target.value)} required />
      </label>
      <label className="block space-y-1 text-sm">
        <span>Пароль</span>
        <Input type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required />
      </label>
      {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{error}</p>}
      <Button type="submit" disabled={busy} className="w-full">Войти</Button>
    </form>
  </main>
}

function Board({ session, onSignOut }: { session: Session; onSignOut: () => void }) {
  const [tasks, setTasks] = useState<BoardTask[] | null>(null)
  const [error, setError] = useState('')
  const saved = read<Partial<Saved>>(FILTERS_KEY)
  const [who, setWho] = useState<Filters['who']>(saved?.who ?? '')
  const [topic, setTopic] = useState<Filters['topic']>(saved?.topic ?? '')
  const [order, setOrder] = useState<Order>(saved?.order ?? 'priority')
  const [query, setQuery] = useState('')
  const [doneShown, setDoneShown] = useState(DONE_PAGE)
  const [editing, setEditing] = useState<BoardTask | 'new' | null>(null)
  const [photos, setPhotos] = useState<Partial<Record<Who, string>>>({})

  const call = useCallback(async <T,>(path: string, init?: RequestInit): Promise<T> => {
    try {
      return await boardFetch<T>(path, session.token, init)
    } catch (failure) {
      if (failure instanceof SignedOut) onSignOut()
      throw failure
    }
  }, [session.token, onSignOut])

  const load = useCallback(() => call<{ tasks: BoardTask[] }>('/tasks')
    .then(result => { setTasks(result.tasks); setError('') })
    .catch(() => setError('Не удалось загрузить задачи')), [call])

  useEffect(() => { load() }, [load])
  // no photos is fine, the circles fall back to a letter
  useEffect(() => { call<{ photos: Partial<Record<Who, string>> }>('/people').then(r => setPhotos(r.photos ?? {})).catch(() => {}) }, [call])
  useEffect(() => { localStorage.setItem(FILTERS_KEY, JSON.stringify({ who, topic, order })) }, [who, topic, order])

  const visible = useMemo(
    () => filterTasks(tasks ?? [], { who, topic, query }),
    [tasks, who, topic, query],
  )
  const columnCards = (status: Status) => {
    const cards = shownColumn(visible, status, order)
    return status === 'done' && !query.trim() ? cards.slice(0, doneShown) : cards
  }

  const onDragEnd = ({ draggableId, destination }: DropResult) => {
    if (!destination || !tasks) return
    const id = Number(draggableId)
    const status = destination.droppableId as Status
    const card = tasks.find(t => t.id === id)
    if (!card) return
    const full = sortedColumn(tasks, status).filter(t => t.id !== id)
    const shown = columnCards(status).filter(t => t.id !== id)
    const index = dropIndex(full, shown, destination.index, card, order)
    if (card.status === status && sortedColumn(tasks, status).findIndex(t => t.id === id) === index) return
    setTasks(moveTask(tasks, id, status, index))
    call(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify({ status, position: index }) })
      .catch(() => { setError('Перенос не сохранился'); load() })
  }

  const saveTask = (next: BoardTask) => {
    setTasks(current => {
      if (!current) return [next]
      const known = current.some(t => t.id === next.id)
      const shifted = known ? current : current.map(t => t.status === next.status ? { ...t, position: t.position + 1 } : t)
      return known ? shifted.map(t => t.id === next.id ? next : t) : [...shifted, next]
    })
    // a column change from the dialog renumbers on the server; take its order
    load()
  }

  return <Photos.Provider value={photos}><main className="flex h-dvh flex-col bg-[var(--workspace-bg)] text-[var(--workspace-ink)]">
    <header className="flex flex-wrap items-center gap-2 border-b border-[var(--workspace-hairline)] bg-[var(--workspace-panel)] px-4 py-3">
      <h1 className="mr-2 text-lg font-semibold">Задачи</h1>
      <Button onClick={() => setEditing('new')} className="font-semibold">
        <LuPlus className="mr-1 inline h-4 w-4" aria-hidden />Добавить задачу
      </Button>
      <Input type="search" aria-label="Поиск" placeholder="Поиск или XT-123" value={query}
        onChange={e => setQuery(e.target.value)} className="w-full min-w-0 sm:w-56" />
      <Select aria-label="Топик" value={topic} onChange={e => setTopic(e.target.value as Filters['topic'])} className="w-auto">
        <option value="">Все топики</option>
        <option value="none">Без топика</option>
        {TOPICS.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
      </Select>
      <Select aria-label="Порядок" value={order} onChange={e => setOrder(e.target.value as Order)} className="w-auto">
        <option value="priority">По приоритету</option>
        <option value="manual">Свой порядок</option>
      </Select>
      <div className="flex items-center gap-1.5" role="group" aria-label="Чьи задачи">
        {PEOPLE.map(p => <button key={p.id} type="button" aria-label={p.name} title={p.name} aria-pressed={who === p.id}
          onClick={() => setWho(who === p.id ? '' : p.id)}
          className={`rounded-full p-0.5 ring-2 ${who === p.id ? 'ring-[var(--workspace-accent)]' : 'ring-transparent'}`}>
          <Avatar who={p.id} className="h-8 w-8 text-sm" />
        </button>)}
        <button type="button" aria-pressed={!who} onClick={() => setWho('')}
          className={`h-8 rounded-full bg-[var(--workspace-fill)] px-3 text-sm ring-2 ${who ? 'text-[var(--workspace-muted)] ring-transparent' : 'font-semibold ring-[var(--workspace-accent)]'}`}>
          Все
        </button>
      </div>
      <span className="ml-auto text-sm text-[var(--workspace-muted)]">{nameOf(session.username)}</span>
      <Button variant="quiet" onClick={onSignOut}>Выйти</Button>
    </header>
    {error && <p role="alert" className="px-4 pt-2 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    {tasks === null && !error && <p className="p-4 text-sm text-[var(--workspace-muted)]">Загрузка…</p>}
    {tasks !== null && <WaitingList tasks={tasks} who={who || personOf(session.username)} me={personOf(session.username)} onOpen={setEditing} />}
    {tasks !== null && <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex min-h-0 flex-1 snap-x gap-3 overflow-x-auto p-3 [scrollbar-color:var(--workspace-control)_transparent] [scrollbar-width:thin]">
        {COLUMNS.map(column => {
          const cards = columnCards(column.id)
          const total = sortedColumn(visible, column.id).length
          return <section key={column.id} aria-label={`${column.title} (${total})`}
            className="flex w-[17rem] shrink-0 snap-start flex-col rounded-[var(--radius-card,12px)] bg-[var(--workspace-fill)]">
            <h2 className="px-3 pb-1 pt-3 text-sm font-semibold">
              {column.title} <span className="font-normal text-[var(--workspace-muted)]">{total}</span>
            </h2>
            <Droppable droppableId={column.id}>
              {provided => <div ref={provided.innerRef} {...provided.droppableProps}
                className="min-h-16 flex-1 space-y-2 overflow-y-auto px-2 pb-2 [scrollbar-color:var(--workspace-control)_transparent] [scrollbar-width:thin]">
                {cards.map((card, index) => <Draggable key={card.id} draggableId={String(card.id)} index={index}>
                  {drag => <div ref={drag.innerRef} {...drag.draggableProps} {...drag.dragHandleProps}>
                    <Card task={card} tasks={tasks} onOpen={setEditing} />
                  </div>}
                </Draggable>)}
                {provided.placeholder}
                {column.id === 'done' && !query.trim() && total > cards.length &&
                  <Button variant="secondary" className="w-full" onClick={() => setDoneShown(n => n + DONE_PAGE)}>
                    Показать ещё ({total - cards.length})
                  </Button>}
              </div>}
            </Droppable>
          </section>
        })}
      </div>
    </DragDropContext>}
    {editing && <TaskDialog key={editing === 'new' ? 'new' : editing.id} task={editing === 'new' ? null : editing} tasks={tasks ?? []} me={session.username} call={call}
      onSaved={saveTask} onClose={() => setEditing(null)} />}
  </main></Photos.Provider>
}

function Avatar({ who, className }: { who: Who; className: string }) {
  const photo = useContext(Photos)[who]
  if (photo) return <img src={photo} alt="" className={`rounded-full object-cover ${className}`} />
  const color = who === 'damir' ? 'var(--chart-1)' : 'var(--chart-3)'
  return <span aria-hidden className={`grid place-items-center rounded-full font-semibold ${className}`}
    style={{ backgroundColor: `color-mix(in srgb, ${color} 28%, var(--workspace-panel))` }}>{nameOf(who)[0]}</span>
}

function PriorityMark({ priority }: { priority: Priority }) {
  const { label, mark, color } = PRIORITIES.find(p => p.id === priority) ?? PRIORITIES[2]
  return <span role="img" aria-label={`Приоритет: ${label}`} title={`Приоритет: ${label}`} className="font-semibold" style={{ color }}>
    {mark}{priority === 'rush' && ` ${label}`}
  </span>
}

function TopicLabel({ topic }: { topic: Topic }) {
  const { label, color } = topicOf(topic)
  return <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs"
    style={{ backgroundColor: `color-mix(in srgb, ${color} 18%, transparent)` }}>
    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} aria-hidden />{label}
  </span>
}

function formatDate(value: string | null) {
  if (!value) return ''
  const [year, month, day] = value.split('-')
  return `${day}.${month}.${year}`
}

const formatTime = (value: string) => new Date(value).toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' })

const OWNERS: Record<Who, string> = { damir: 'Дамира', alex: 'Алекса' }

function CardLink({ task, onOpen }: { task: BoardTask; onOpen: (task: BoardTask) => void }) {
  return <button type="button" title={task.title} onClick={event => { event.stopPropagation(); onOpen(task) }}
    className="font-mono underline decoration-dotted underline-offset-2 hover:text-[var(--workspace-ink)]">XT-{task.number}</button>
}

// follows the person picked in the header, with "everybody" it is about the one signed in
function WaitingList({ tasks, who, me, onOpen }: { tasks: BoardTask[]; who: Who; me: Who; onOpen: (task: BoardTask) => void }) {
  const rows = waitingFor(tasks, who)
  const title = who === me ? 'Тебя ждут' : `${OWNERS[who]} ждут`
  const owner = (task: BoardTask) => !task.assignee ? '' : task.assignee === me ? ' (твоя)' : ` ${OWNERS[task.assignee]}`
  if (!rows.length) return null
  return <details open className="border-b border-[var(--workspace-hairline)] bg-[var(--workspace-panel)] px-4 py-2 text-sm">
    <summary className="cursor-pointer font-semibold text-[var(--tint-amber-ink)]">{title} ({rows.length})</summary>
    <ul aria-label={title} className="mt-1 max-h-32 space-y-1 overflow-y-auto">
      {rows.map(({ mine, others }) => <li key={mine.id}>
        {others.map((other, index) => <span key={other.id}>
          {index > 0 && ', '}<CardLink task={other} onOpen={onOpen} />{owner(other)}
        </span>)}
        {others.length > 1 ? ' ждут ' : ' ждёт '}{who === me && 'твою '}<CardLink task={mine} onOpen={onOpen} /> · {mine.title}
      </li>)}
    </ul>
  </details>
}

function LinkMarks({ label, cards, color, onOpen }: {
  label: string; cards: BoardTask[]; color: string; onOpen: (task: BoardTask) => void
}) {
  if (!cards.length) return null
  return <p className="text-xs" style={{ color }}>
    {label} {cards.map((card, index) => <span key={card.id}>{index > 0 && ', '}<CardLink task={card} onOpen={onOpen} /></span>)}
  </p>
}

function Card({ task, tasks, onOpen }: { task: BoardTask; tasks: BoardTask[]; onOpen: (task: BoardTask) => void }) {
  return <article onClick={() => onOpen(task)}
    className="cursor-pointer space-y-1.5 rounded-lg border border-[var(--workspace-card-border)] bg-[var(--workspace-panel)] p-2.5 text-sm shadow-[var(--workspace-card-shadow)] hover:border-[var(--workspace-accent-line)]">
    <div className="flex items-center justify-between gap-2 text-xs text-[var(--workspace-muted)]">
      <span className="inline-flex items-center gap-1.5"><span className="font-mono">XT-{task.number}</span><PriorityMark priority={task.priority} /></span>
      <span>{formatDate(task.date)}</span>
    </div>
    <p className="font-medium leading-snug">{task.title}</p>
    <LinkMarks label="ждёт" cards={waitsFor(tasks, task)} color="var(--tint-amber-ink)" onOpen={onOpen} />
    <LinkMarks label="держит" cards={heldBy(tasks, task)} color="var(--tint-red-ink)" onOpen={onOpen} />
    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--workspace-muted)]">
      {task.topic && <TopicLabel topic={task.topic} />}
      <span className="inline-flex items-center gap-1">
        {task.assignee && <Avatar who={task.assignee} className="h-5 w-5 text-[0.65rem]" />}{nameOf(task.assignee)}
      </span>
      {task.comments_count > 0 && <span className="ml-auto inline-flex items-center gap-0.5" title="Комментарии">
        <LuMessageSquare className="h-3.5 w-3.5" aria-hidden />{task.comments_count}
      </span>}
    </div>
  </article>
}

type Call = <T>(path: string, init?: RequestInit) => Promise<T>

function today() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

function TaskDialog({ task, tasks, me, call, onSaved, onClose }: {
  task: BoardTask | null; tasks: BoardTask[]; me: Author; call: Call; onSaved: (task: BoardTask) => void; onClose: () => void
}) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [details, setDetails] = useState(task?.details ?? '')
  const [assignee, setAssignee] = useState<Who | ''>(task ? task.assignee ?? '' : PEOPLE.find(p => p.id === me)?.id ?? 'damir')
  const [topic, setTopic] = useState<Topic | ''>(task?.topic ?? '')
  const [priority, setPriority] = useState<Priority>(task?.priority ?? 'medium')
  const [status, setStatus] = useState<Status>(task?.status ?? 'todo')
  const [date, setDate] = useState(task ? task.date ?? '' : today())
  const [waits, setWaits] = useState((task?.waits_for ?? []).join(', '))
  const links = readNumbers(waits, tasks, task)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (links.error) return
    setBusy(true)
    setError('')
    const body = { title, details, assignee: assignee || null, topic: topic || null, priority, date: date || null, status, waits_for: links.numbers }
    try {
      const saved = await call<BoardTask>(task ? `/tasks/${task.id}` : '/tasks', {
        method: task ? 'PATCH' : 'POST',
        // moving to another column from the dialog puts the card on top there
        body: JSON.stringify(task && status !== task.status ? { ...body, position: 0 } : body),
      })
      onSaved(saved)
      onClose()
    } catch {
      setError('Не сохранилось, попробуйте ещё раз')
      setBusy(false)
    }
  }

  return <Modal title={task ? `XT-${task.number}` : 'Новая задача'} onClose={onClose} busy={busy} wide>
    <form onSubmit={submit} className="space-y-3 p-6">
      <label className="block space-y-1 text-sm"><span>Название</span>
        <Input value={title} onChange={e => setTitle(e.target.value)} required maxLength={300} autoFocus={!task} />
      </label>
      <label className="block space-y-1 text-sm"><span>Пояснение</span>
        <textarea value={details} onChange={e => setDetails(e.target.value)} rows={4} maxLength={5000} className="ui-input w-full" />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block space-y-1 text-sm"><span>Исполнитель</span>
          <Select value={assignee} onChange={e => setAssignee(e.target.value as Who | '')}>
            {PEOPLE.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            <option value="">Никто</option>
          </Select>
        </label>
        <label className="block space-y-1 text-sm"><span>Топик</span>
          <Select value={topic} onChange={e => setTopic(e.target.value as Topic | '')}>
            <option value="">Без топика</option>
            {TOPICS.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
          </Select>
        </label>
        <label className="block space-y-1 text-sm"><span>Приоритет</span>
          <Select value={priority} onChange={e => setPriority(e.target.value as Priority)}>
            {PRIORITIES.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
          </Select>
        </label>
        <label className="block space-y-1 text-sm"><span>Колонка</span>
          <Select value={status} onChange={e => setStatus(e.target.value as Status)}>
            {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
          </Select>
        </label>
        <label className="block space-y-1 text-sm"><span>Дата</span>
          <Input type="date" value={date} onChange={e => setDate(e.target.value)} />
        </label>
      </div>
      <label className="block space-y-1 text-sm"><span>Ждёт таск:</span>
        <Input value={waits} onChange={e => setWaits(e.target.value)} placeholder="1008, 1009" autoComplete="off"
          aria-invalid={!!links.error} />
      </label>
      {links.error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{links.error}</p>}
      {links.numbers.length > 0 && <ul className="space-y-1 text-sm text-[var(--workspace-muted)]">
        {tasks.filter(t => links.numbers.includes(t.number)).map(t => <li key={t.id}>
          XT-{t.number} · {t.title} · {nameOf(t.assignee)}{t.status === 'done' && ' · готово'}
        </li>)}
      </ul>}
      {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{error}</p>}
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose} disabled={busy}>Отмена</Button>
        <Button type="submit" disabled={busy || !!links.error}>Сохранить</Button>
      </div>
    </form>
    {task && <Comments task={task} call={call} onAdded={() => onSaved({ ...task, comments_count: task.comments_count + 1 })} />}
    {task && <History task={task} call={call} />}
  </Modal>
}

function Comments({ task, call, onAdded }: { task: BoardTask; call: Call; onAdded: () => void }) {
  const [comments, setComments] = useState<BoardComment[] | null>(null)
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    call<{ comments: BoardComment[] }>(`/tasks/${task.id}/comments`)
      .then(result => setComments(result.comments))
      .catch(() => setError('Комментарии не загрузились'))
  }, [call, task.id])

  const send = async (event: FormEvent) => {
    event.preventDefault()
    if (!text.trim()) return
    setBusy(true)
    setError('')
    try {
      const comment = await call<BoardComment>(`/tasks/${task.id}/comments`, {
        method: 'POST', body: JSON.stringify({ body: text }),
      })
      setComments(current => [...(current ?? []), comment])
      setText('')
      onAdded()
    } catch {
      setError('Комментарий не отправился')
    } finally {
      setBusy(false)
    }
  }

  return <section aria-label="Комментарии" className="space-y-3 border-t border-[var(--workspace-hairline)] p-6">
    <h3 className="text-sm font-semibold">Комментарии</h3>
    {comments?.length === 0 && <p className="text-sm text-[var(--workspace-muted)]">Пока нет</p>}
    <ul className="space-y-2">
      {comments?.map(c => <li key={c.id} className="rounded-lg bg-[var(--workspace-fill)] p-2.5 text-sm">
        <div className="mb-1 text-xs text-[var(--workspace-muted)]">
          {nameOf(c.author)} · {formatTime(c.created_at)}
        </div>
        <p className="whitespace-pre-wrap">{c.body}</p>
      </li>)}
    </ul>
    {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{error}</p>}
    <form onSubmit={send} className="space-y-2">
      <textarea aria-label="Новый комментарий" value={text} onChange={e => setText(e.target.value)} rows={3}
        maxLength={5000} className="ui-input w-full" />
      <div className="flex justify-end">
        <Button type="submit" disabled={busy || !text.trim()}>Отправить</Button>
      </div>
    </form>
  </section>
}

const FIELDS: Record<BoardEvent['field'], string> = {
  created: 'карточка создана', title: 'название', details: 'пояснение изменено', assignee: 'исполнитель', date: 'дата',
  topic: 'топик', priority: 'приоритет', status: 'колонка', waits_for: 'ждёт',
}

function eventText({ field, old, new: next }: BoardEvent): string {
  if (field === 'created' || field === 'details') return FIELDS[field]
  const label = (value: string | null) => {
    if (!value) return 'нет'
    if (field === 'status') return COLUMNS.find(c => c.id === value)?.title ?? value
    if (field === 'priority') return PRIORITIES.find(p => p.id === value)?.label ?? value
    if (field === 'topic') return TOPICS.find(t => t.id === value)?.label ?? value
    if (field === 'assignee') return PEOPLE.find(p => p.id === value)?.name ?? value
    return field === 'date' ? formatDate(value) : value
  }
  return `${FIELDS[field]}: ${label(old)} → ${label(next)}`
}

function History({ task, call }: { task: BoardTask; call: Call }) {
  const [events, setEvents] = useState<BoardEvent[] | null>(null)
  const [error, setError] = useState('')
  useEffect(() => {
    call<{ events: BoardEvent[] }>(`/tasks/${task.id}/history`)
      .then(result => setEvents(result.events))
      .catch(() => setError('История не загрузилась'))
  }, [call, task.id])
  return <section aria-label="История" className="space-y-2 border-t border-[var(--workspace-hairline)] p-6">
    <h3 className="text-sm font-semibold">История</h3>
    {error && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">{error}</p>}
    {events?.length === 0 && <p className="text-sm text-[var(--workspace-muted)]">Пока пусто: записи идут с 24.12.2026</p>}
    <ul className="space-y-1 text-sm">
      {events?.map(e => <li key={e.id}>
        <span className="text-[var(--workspace-muted)]">{formatTime(e.created_at)} · {nameOf(e.author)}:</span> {eventText(e)}
      </li>)}
    </ul>
  </section>
}
