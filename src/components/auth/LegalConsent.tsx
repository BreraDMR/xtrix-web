import { acceptedFor, type LegalDocument, type LegalVersions } from '../../hooks/useLegalVersions'
import { useTranslation } from '../../hooks/useTranslation'

export default function LegalConsent({ versions, documents, checked, onChange }: {
  versions: LegalVersions | undefined
  documents: LegalDocument[]
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  const { t } = useTranslation()
  if (!acceptedFor(versions, documents)) return null
  const visitor = documents.includes('visitor_terms')
  const links = visitor
    ? [{ key: 'visitor_terms', label: t('legal.readVisitor') }]
    : [{ key: 'terms', label: t('legal.terms') }, { key: 'dpa', label: t('legal.dpa') }]
  return <div className="space-y-1.5 text-sm">
    <label className="flex items-start gap-2">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="mt-1" />
      <span>{t(visitor ? 'legal.acceptVisitor' : 'legal.acceptCrm')}</span>
    </label>
    <p className="flex flex-wrap gap-x-4 pl-6">
      {links.map(({ key, label }) => {
        const url = versions?.urls?.[key as LegalDocument]
        return url ? <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="font-medium text-[var(--workspace-accent)] underline">{label}</a> : null
      })}
    </p>
  </div>
}
