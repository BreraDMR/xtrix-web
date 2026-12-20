import { useTranslation } from '../../hooks/useTranslation'
import Select from '../../ui/Select'
import { useSalonTags } from '../business/clientTags'

// Filter the client list by a tag (D2). Hidden while the salon has no tags.
export default function ClientTagFilter({ value, onChange }: { value: string; onChange: (tag: string) => void }) {
  const { t } = useTranslation()
  const tags = useSalonTags()
  const list = Array.isArray(tags.data) ? tags.data : []
  if (list.length === 0 && !value) return null
  return (
    <Select aria-label={t('clients.tagFilter')} value={value} onChange={(e) => onChange(e.target.value)} className="w-full sm:w-auto">
      <option value="">{t('clients.tagFilterAll')}</option>
      {value && !list.some((tag) => tag.name === value) && <option value={value}>{value}</option>}
      {list.map((tag) => <option key={tag.name} value={tag.name}>{tag.name}</option>)}
    </Select>
  )
}
