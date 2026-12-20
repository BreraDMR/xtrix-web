import Input from '../../ui/Input'
import Select from '../../ui/Select'
import { emptyValue, type FieldShape, type FieldValue } from './fieldValue'

// what an <input> shows; the api keeps ISO date-times with seconds, datetime-local wants minutes
function inputValue(field: FieldShape, value: FieldValue | undefined): string {
  if (emptyValue(value)) return ''
  if (field.kind === 'datetime') return String(value).slice(0, 16)
  return String(value)
}

type Props = {
  field: FieldShape
  value: FieldValue | undefined
  onChange: (value: FieldValue) => void
  idPrefix: string
  disabled?: boolean
}

// One salon field by its type: the client card, the visit window and online booking draw it the same way.
export default function FieldInput({ field, value, onChange, idPrefix, disabled = false }: Props) {
  const id = `${idPrefix}-${field.id}`
  const title = field.required ? `${field.label} *` : field.label
  if (field.kind === 'checkbox') {
    return (
      <label className="flex items-center gap-2 text-sm text-[var(--workspace-ink)]">
        <input type="checkbox" disabled={disabled} checked={value === true}
          onChange={(e) => onChange(e.target.checked)} />
        {title}
      </label>
    )
  }
  if (field.kind === 'multiselect') {
    const picked = Array.isArray(value) ? value : []
    return (
      <fieldset>
        <legend className="text-sm font-medium text-[var(--workspace-ink)]">{title}</legend>
        <div className="mt-1 flex flex-wrap gap-3">
          {(field.options ?? []).map((option) => (
            <label key={option} className="flex items-center gap-1 text-sm">
              <input type="checkbox" disabled={disabled} checked={picked.includes(option)}
                onChange={(e) => onChange(e.target.checked
                  ? [...picked, option] : picked.filter((item) => item !== option))} />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
    )
  }
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-[var(--workspace-ink)]">{title}</label>
      {field.kind === 'select' ? (
        <Select id={id} disabled={disabled} value={inputValue(field, value)}
          onChange={(e) => onChange(e.target.value || null)}>
          <option value="">—</option>
          {(field.options ?? []).map((option) => <option key={option} value={option}>{option}</option>)}
        </Select>
      ) : (
        <Input
          id={id}
          disabled={disabled}
          type={field.kind === 'number' ? 'number' : field.kind === 'date' ? 'date'
            : field.kind === 'datetime' ? 'datetime-local' : 'text'}
          maxLength={field.kind === 'text' ? 1000 : undefined}
          value={inputValue(field, value)}
          onChange={(e) => {
            const text = e.target.value
            onChange(field.kind === 'number' ? (text === '' ? null : Number(text)) : text)
          }}
        />
      )}
    </div>
  )
}
