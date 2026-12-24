import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Input from '../../ui/Input'
import Select from '../../ui/Select'
import { CLIENT_TAGS_KEY, TAG_COLORS, tagChipClass, useSalonTags, type SalonTag, type TagColor } from './clientTags'

const colorNames: Record<TagColor, TranslationKey> = {
  amber: 'clientTags.color.amber', blue: 'clientTags.color.blue', green: 'clientTags.color.green',
  pink: 'clientTags.color.pink', red: 'clientTags.color.red',
}

// The salon's client tags (D2): colours, rename and remove for every client at once. Owner-level or a staff role
// with "clients: edit" (W64, from the clients menu); the api checks it.
export default function ClientTagsCard({ inPanel = false }: { inPanel?: boolean }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const tags = useSalonTags()
  const [error, setError] = useState('')
  const list = Array.isArray(tags.data) ? tags.data : []

  const run = async (request: () => Promise<unknown>) => {
    setError('')
    try {
      await request()
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: CLIENT_TAGS_KEY }),
        queryClient.invalidateQueries({ queryKey: ['client-profile'] }),
        queryClient.invalidateQueries({ queryKey: ['clients'] }),
      ])
    } catch (err) {
      setError(apiErrorMessage(err, t('clientTags.saveFailed')))
    }
  }

  return (
    <Card className="p-5">
      {/* in the side panel its title already names the card */}
      {!inPanel && <h2 className="text-[15px] font-semibold text-[var(--workspace-ink)]">{t('clientTags.title')}</h2>}
      <p className="mt-1 text-sm text-[var(--workspace-muted)]">{t('clientTags.hint')}</p>
      {list.length === 0
        ? <p className="mt-3 text-sm text-[var(--workspace-muted)]">{t('clientTags.empty')}</p>
        : <ul className="mt-3 grid gap-2">
          {list.map((tag) => <TagRow key={tag.name} tag={tag} run={run} />)}
        </ul>}
      {error && <p role="alert" className="mt-3 text-sm text-[var(--tint-red-ink)]">{error}</p>}
    </Card>
  )
}

function TagRow({ tag, run }: { tag: SalonTag; run: (request: () => Promise<unknown>) => Promise<void> }) {
  const { t } = useTranslation()
  const [renaming, setRenaming] = useState(false)
  const [name, setName] = useState(tag.name)
  const [confirming, setConfirming] = useState(false)

  const rename = async () => {
    const next = name.trim().replace(/\s+/g, ' ')
    if (!next || next === tag.name) { setRenaming(false); return }
    await run(() => api.post('/businesses/me/client-tags/rename', { name: tag.name, new_name: next }))
    setRenaming(false)
  }

  return (
    <li className="flex flex-wrap items-center gap-2 rounded-lg border border-[var(--workspace-line)] p-2">
      {renaming
        ? <Input aria-label={`${t('clientTags.newName')}: ${tag.name}`} value={name} maxLength={40} className="min-w-0 flex-1"
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') { event.preventDefault(); void rename() }
            if (event.key === 'Escape') { setRenaming(false); setName(tag.name) }
          }} />
        : <span className={`rounded-md px-2 py-1 text-xs ${tag.color ? tagChipClass[tag.color] : 'bg-[var(--workspace-accent-soft)] text-[var(--workspace-accent)]'}`}>
          {tag.name}
        </span>}
      <span className="flex-1 text-xs text-[var(--workspace-muted)]">
        {t('clientTags.clients').replace('{count}', String(tag.clients))}
      </span>
      <Select aria-label={`${t('clientTags.colour')}: ${tag.name}`} value={tag.color ?? ''} className="w-auto"
        onChange={(event) => void run(() => api.put('/businesses/me/client-tags',
          { name: tag.name, color: (event.target.value || null) as TagColor | null }))}>
        <option value="">{t('clientTags.noColour')}</option>
        {TAG_COLORS.map((color) => <option key={color} value={color}>{t(colorNames[color])}</option>)}
      </Select>
      {renaming
        ? <Button variant="secondary" onClick={() => void rename()}>{t('common.save')}</Button>
        : <Button variant="quiet" aria-label={`${t('clientTags.rename')}: ${tag.name}`} onClick={() => setRenaming(true)}>
          {t('clientTags.rename')}
        </Button>}
      {confirming
        ? <Button variant="danger" onClick={() => void run(() => api.post('/businesses/me/client-tags/remove', { name: tag.name }))}>
          {t('clientTags.removeConfirm').replace('{count}', String(tag.clients))}
        </Button>
        : <Button variant="quiet" aria-label={`${t('clientTags.remove')}: ${tag.name}`} onClick={() => setConfirming(true)}>
          {t('clientTags.remove')}
        </Button>}
    </li>
  )
}
