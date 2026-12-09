import { useQuery } from '@tanstack/react-query'

import api from '../../api/client'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'
import Input from '../../ui/Input'
import Select from '../../ui/Select'
import { CLIENT_FIELDS_KEY } from '../business/clientFields'

type Field = Schema<'ClientFieldOut'>

// Filter the client list by one of the salon's own fields (D1.3). Hidden while the salon has none.
export default function ClientFieldFilter({ fieldId, value, onChange }: {
  fieldId: number | null
  value: string
  onChange: (fieldId: number | null, value: string) => void
}) {
  const { t } = useTranslation()
  const fields = useQuery<Field[]>({
    queryKey: CLIENT_FIELDS_KEY,
    queryFn: async () => (await api.get<Field[]>('/businesses/me/client-fields')).data,
  })
  const list = Array.isArray(fields.data) ? fields.data : []
  if (list.length === 0) return null
  const field = list.find((item) => item.id === fieldId)

  return (
    <>
      <Select
        aria-label={t('clients.fieldFilter')}
        value={fieldId ?? ''}
        onChange={(e) => onChange(e.target.value ? Number(e.target.value) : null, '')}
        className="w-full sm:w-auto"
      >
        <option value="">{t('clients.fieldFilterAll')}</option>
        {list.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
      </Select>
      {field && (field.kind === 'select' || field.kind === 'multiselect' || field.kind === 'checkbox') && (
        <Select
          aria-label={t('clients.fieldValue')}
          value={value}
          onChange={(e) => onChange(field.id, e.target.value)}
          className="w-full sm:w-auto"
        >
          <option value="">{t('clients.fieldFilled')}</option>
          {field.kind === 'checkbox'
            ? (<>
                <option value="true">{t('clients.fieldYes')}</option>
                <option value="false">{t('clients.fieldNo')}</option>
              </>)
            : (field.options ?? []).map((option) => <option key={option} value={option}>{option}</option>)}
        </Select>
      )}
      {field && !(field.kind === 'select' || field.kind === 'multiselect' || field.kind === 'checkbox') && (
        <Input
          aria-label={t('clients.fieldValue')}
          placeholder={t('clients.fieldFilled')}
          maxLength={200}
          value={value}
          onChange={(e) => onChange(field.id, e.target.value)}
          className="w-full sm:w-auto"
        />
      )}
    </>
  )
}
