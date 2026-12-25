import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { LuClipboardList } from 'react-icons/lu'
import visitorApi, { visitorKey } from '../../api/visitorClient'
import { apiErrorCode } from '../../api/errors'
import type { Schema } from '../../api/types'
import Button from '../../ui/Button'
import { Notice } from './VisitorUi'
import { useTranslation } from '../../hooks/useTranslation'

type Questionnaire = Schema<'VisitorQuestionnaireOut'>
type Link = Schema<'VisitorQuestionnaireLinkOut'>

// W91: the form before the visit, as in the app (W45). The api answers only for a planned visit still ahead
// whose service has a form; anything else - and a failed check - shows nothing, the visit page stays.
export default function VisitQuestionnaire({ visitId }: { visitId: number }) {
  const { t } = useTranslation()
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const form = useQuery({
    queryKey: visitorKey('visit', visitId, 'questionnaire'),
    retry: false,
    queryFn: async ({ signal }) => (await visitorApi.get<Questionnaire>(`/visitor/visits/${visitId}/questionnaire`, { signal })).data,
  })
  if (!form.data || !(form.data.available || form.data.submitted)) return null

  async function fill() {
    if (busy) return
    setBusy(true); setFailed(false)
    try {
      // a fresh one-visit link each time, the same form the salon's link opens; same tab, a popup would be blocked
      const { data } = await visitorApi.post<Link>(`/visitor/visits/${visitId}/questionnaire-link`)
      window.location.assign(data.url)
    } catch (error) {
      // sent meanwhile (another tab, the salon's link) - the check below turns the card into "sent"
      if (apiErrorCode(error) !== 'questionnaire_already_submitted') setFailed(true)
      void form.refetch()
    } finally {
      setBusy(false)
    }
  }

  return <section className="ui-card p-5 sm:p-7" aria-labelledby={`visit-${visitId}-questionnaire`}>
    <h3 id={`visit-${visitId}-questionnaire`} className="flex items-center gap-2 text-[17px] font-semibold tracking-[-0.02em]">
      <LuClipboardList aria-hidden="true" />{t('visitor.questionnaire.title')}
    </h3>
    {form.data.submitted ? <p className="mt-2 text-sm text-[var(--workspace-muted)]">{t('visitor.questionnaire.sent')}</p> : <>
      <p className="mt-2 text-sm text-[var(--workspace-muted)]">{t('visitor.questionnaire.hint')}</p>
      <Button className="mt-4" disabled={busy} onClick={() => void fill()}>{t('visitor.questionnaire.fill')}</Button>
      {failed && <Notice tone="error" className="mt-3">{t('visitor.questionnaire.failed')}</Notice>}
    </>}
  </section>
}
