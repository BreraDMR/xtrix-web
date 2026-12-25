import { useId, useMemo, useState, type InputHTMLAttributes } from 'react'

import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'

type ClientOut = Schema<'ClientOut'>

const MAX_SHOWN = 8
const fold = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase()
const digits = (text: string) => text.replace(/\D/g, '')

// name with or without accents, a piece of the phone (spaces and + don't matter), a piece of the email
function matchClients(clients: ClientOut[], query: string): ClientOut[] {
  const q = fold(query.trim())
  if (!q) return []
  const qDigits = digits(q)
  const phoneLike = qDigits.length >= 3 && /^[\d\s+()-]+$/.test(q)
  return clients.filter((client) =>
    fold(client.full_name).includes(q) ||
    (phoneLike && !!client.contact_phone && digits(client.contact_phone).includes(qDigits)) ||
    (!!client.contact_email && client.contact_email.toLocaleLowerCase().includes(q)),
  ).slice(0, MAX_SHOWN)
}

type Option = { kind: 'client'; client: ClientOut } | { kind: 'new'; name: string }

interface Props {
  id: string
  clients: ClientOut[]
  value: string
  onChange: (text: string) => void
  onPick: (client: ClientOut) => void
  onNew: (name: string) => void
  disabled?: boolean
  inputProps?: InputHTMLAttributes<HTMLInputElement>
}

// XT-1152: the client is found by typing, not by scrolling a list of every client. The matches drop
// under the field; a name nobody has is offered as a new client, created together with the visit.
export default function ClientCombobox({ id, clients, value, onChange, onPick, onNew, disabled, inputProps }: Props) {
  const { t } = useTranslation()
  const listId = useId()
  const [open, setOpen] = useState(false)
  // nothing is highlighted until the arrows move: Enter alone never picks someone by surprise
  const [active, setActive] = useState(-1)

  const options = useMemo<Option[]>(() => {
    const name = value.trim()
    if (!name) return []
    const found: Option[] = matchClients(clients, name).map((client) => ({ kind: 'client', client }))
    const looksLikeName = !/^[\d\s+()-]+$/.test(name) && !name.includes('@')
    const taken = clients.some((client) => fold(client.full_name) === fold(name))
    return looksLikeName && !taken ? [...found, { kind: 'new', name }] : found
  }, [clients, value])
  const shown = open && options.length > 0

  const choose = (option: Option) => {
    setOpen(false)
    if (option.kind === 'client') onPick(option.client)
    else onNew(option.name)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setOpen(true)
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActive((index) => index < 0
        ? (step > 0 ? 0 : options.length - 1)
        : (index + step + options.length) % options.length)
    } else if (event.key === 'Enter' && shown) {
      // Enter in an open list picks or just closes it; it must not send the half-filled form
      event.preventDefault()
      if (active >= 0 && active < options.length) choose(options[active])
      else setOpen(false)
    } else if (event.key === 'Escape' && shown) {
      event.preventDefault()
      setOpen(false)
    }
  }

  return (
    <div className="relative">
      <input
        {...inputProps}
        id={id}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={shown}
        aria-controls={listId}
        aria-activedescendant={shown && active >= 0 ? `${listId}-${active}` : undefined}
        autoComplete="off"
        value={value}
        disabled={disabled}
        placeholder={t('visits.searchClientPlaceholder')}
        className="ui-input"
        onChange={(event) => { onChange(event.target.value); setOpen(true); setActive(-1) }}
        onFocus={() => { setOpen(true); setActive(-1) }}
        onBlur={() => setOpen(false)}
        onKeyDown={onKeyDown}
      />
      {shown && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-20 mt-1 max-h-72 w-full overflow-auto rounded-[var(--radius-control)] border border-[var(--workspace-line)] bg-[var(--workspace-bg)] py-1 shadow-lg"
        >
          {options.map((option, index) => (
            <li
              key={option.kind === 'client' ? option.client.id : 'new'}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === active}
              // mousedown, not click: the field's blur would close the list before the click lands
              onMouseDown={(event) => { event.preventDefault(); choose(option) }}
              onMouseEnter={() => setActive(index)}
              className={`cursor-pointer px-3 py-2 text-sm ${index === active ? 'bg-[var(--workspace-fill)]' : ''}`}
            >
              {option.kind === 'client' ? (
                <>
                  {option.client.full_name}
                  {(option.client.contact_phone || option.client.contact_email) && (
                    <span className="text-[var(--workspace-muted)]"> · {option.client.contact_phone || option.client.contact_email}</span>
                  )}
                </>
              ) : (
                <span className="font-medium">+ {t('visits.newClientOption').replace('{name}', option.name)}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
