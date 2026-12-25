import { useQuery } from '@tanstack/react-query'
import type { AxiosInstance } from 'axios'
import api from '../../api/client'
import type { Schema } from '../../api/types'
import { useTranslation } from '../../hooks/useTranslation'

// XT-1194 (LEGAL-03): the published legal texts a sign-up accepts. Nothing published - nothing asked, the
// screens stay as they are; the api refuses a sign-up that misses a published version (422) anyway.
export type LegalVersions = Schema<'LegalVersionsOut'>
export type LegalDocument = 'terms' | 'dpa' | 'visitor_terms'
export const CRM_DOCUMENTS: LegalDocument[] = ['terms', 'dpa']
export const VISITOR_DOCUMENTS: LegalDocument[] = ['visitor_terms']

export function useLegalVersions(client: Pick<AxiosInstance, 'get'> = api, enabled = true) {
  return useQuery({
    queryKey: ['public-legal', client === api ? 'crm' : 'visitor'],
    enabled,
    retry: false,
    staleTime: 5 * 60 * 1000,
    queryFn: async ({ signal }) => (await client.get<LegalVersions>('/public/legal', { signal })).data,
  })
}

// the versions to send for these documents; null when none of them is published
export function acceptedFor(versions: LegalVersions | undefined, documents: LegalDocument[]): Record<string, string> | null {
  const accepted = Object.fromEntries(documents.flatMap((document) => versions?.[document] ? [[document, versions[document] as string]] : []))
  return Object.keys(accepted).length ? accepted : null
}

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
