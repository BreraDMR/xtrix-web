import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'

import api from '../../api/client'
import { apiErrorMessage } from '../../api/errors'
import type { Schema } from '../../api/types'
import { MESSAGE_ROUTES_KEY, type MessageRoutes as Routes, type SmsState } from '../../hooks/useSalonSms'
import { useTranslation } from '../../hooks/useTranslation'
import type { TranslationKey } from '../../i18n/translations'
import Button from '../../ui/Button'
import Card from '../../ui/Card'
import Select from '../../ui/Select'
import { formatDays, formatMonths } from '../../utils/plural'
import { channelNames, kindNames } from './messagingNames'

type Kind = Schema<'MessageKindOut'>
type Item = Routes['items'][number]
type Option = Schema<'MessageRouteOptionOut'>
type Route = Option['route']
type Draft = Record<string, Route>

const routeName = (route: Route) => `messageRoutes.${route}` as TranslationKey
// available: false without a reason - connected, but this installation does not send there yet
const blockOf = (option?: Option) => (!option || option.available ? null : option.reason ?? 'closed')
type Block = NonNullable<ReturnType<typeof blockOf>>
const usesSms = (route: Route | null) => route === 'sms' || route === 'sms_backup'
const PLANS = ['never', 'backup', 'always'] as const
type Plan = (typeof PLANS)[number]
// "Don't send" and WhatsApp are the owner's own choice, the SMS plan leaves them alone
const planned = (item: Item, now: Route | null, plan: Plan): Route | null => {
  if (now !== 'free' && !usesSms(now)) return now
  const wanted: Route = plan === 'always' ? 'sms' : plan === 'backup' ? 'sms_backup' : 'free'
  return item.options?.some((option) => option.route === wanted) ? wanted : 'free'
}
const linkClass = 'font-medium text-[var(--workspace-accent)] underline underline-offset-4'

/** What Xtrix sends. The owner picks the way of each message; without `routes` it is a table to read. */
export default function MessageRoutes({ kinds, routes, sms }: { kinds: Kind[]; routes?: Routes; sms?: SmsState }) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const id = useId()
  // only what the owner touched, so a refetch does not undo it
  const [draft, setDraft] = useState<Draft>({})
  const save = useMutation({
    mutationFn: async (changes: Draft) =>
      (await api.put<Routes>('/businesses/me/message-routes', { routes: changes } as Schema<'MessageRoutesIn'>)).data,
    onSuccess: (data) => {
      queryClient.setQueryData(MESSAGE_ROUTES_KEY, data)
      setDraft({})
    },
  })

  // the salon's main switch lives on another page, and without it no choice here sends anything
  const settings = useQuery<Schema<'NotificationSettingsOut'>>({
    queryKey: ['notification-settings'],
    queryFn: async ({ signal }) => (await api.get('/businesses/me/notification-settings', { signal })).data,
    enabled: routes !== undefined,
    retry: false,
  })
  const messagesOff = !!settings.data && (!settings.data.is_enabled || !settings.data.provider_ready)

  const items = routes?.items ?? []
  const chosen = (item: Item) => draft[item.kind] ?? item.route ?? null
  const changes = Object.fromEntries(items.flatMap((item) =>
    draft[item.kind] && draft[item.kind] !== item.route ? [[item.kind, draft[item.kind]]] : [])) as Draft
  const dirty = Object.keys(changes).length > 0
  const editable = items.filter((item) => item.editable)
  const optionOf = (item: Item) => item.options?.find((option) => option.route === chosen(item))
  const blocks = [...new Set(editable.map((item) => blockOf(optionOf(item))).filter((block): block is Block => block !== null))]
  const offersWhatsapp = !blocks.includes('whatsapp_not_connected')
    && editable.some((item) => item.options?.some((option) => option.reason === 'whatsapp_not_connected'))

  const pick = (kind: string, route: Route) => {
    save.reset()
    setDraft((current) => ({ ...current, [kind]: route }))
  }
  const plan = PLANS.find((option) => editable.every((item) => planned(item, chosen(item), option) === chosen(item))) ?? 'mixed'
  const pickPlan = (next: Plan) => {
    save.reset()
    setDraft((current) => editable.reduce<Draft>((all, item) => {
      const route = planned(item, chosen(item), next)
      return route ? { ...all, [item.kind]: route } : all
    }, { ...current }))
  }
  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (dirty && !save.isPending) save.mutate(changes)
  }

  const kindName = (kind: string) => (kindNames[kind] ? t(kindNames[kind]) : kind)
  const channels = (kind: Kind) => kind.channels.map((channel) => t(channelNames[channel] ?? channel as TranslationKey)).join(', ')
  const optionText = (option: Option, picked: boolean) => {
    // the picked one has its reason under the list: both together don't fit the closed box
    const block = picked ? null : blockOf(option)
    return block ? `${t(routeName(option.route))} (${t(`messageRoutes.why.${block}`)})` : t(routeName(option.route))
  }
  const connect = <Link to="/app/business" className={linkClass}>{t('messageRoutes.connectWhatsapp')}</Link>
  const wayOut: Partial<Record<Block, ReactNode>> = {
    sms_no_credit: <a href="#sms-packs" className={linkClass}>{t('smsPacks.buyPack')}</a>,
    whatsapp_not_connected: connect,
  }

  const channelsCell = (kind: Kind, item?: Item) => {
    if (!item?.editable) return channels(kind)
    const block = blockOf(optionOf(item))
    return <><Select
      className="text-ellipsis max-sm:px-3 max-sm:text-[13px]"
      aria-label={t('messageRoutes.for').replace('{kind}', kindName(item.kind))}
      aria-describedby={block ? `${id}-${block}` : undefined}
      value={chosen(item) ?? ''}
      disabled={save.isPending}
      onChange={(event) => pick(item.kind, event.target.value as Route)}
    >
      {item.options?.map((option) => (
        // the server refuses WhatsApp without an account; SMS can be chosen first and bought later
        <option key={option.route} value={option.route}
          disabled={option.reason === 'whatsapp_not_connected' && option.route !== item.route}>
          {optionText(option, option.route === chosen(item))}
        </option>
      ))}
    </Select>
    {block && <span className="mt-1 block text-[13px] text-[var(--tint-amber-ink)]">{t(`messageRoutes.why.${block}`)}</span>}
    </>
  }

  // On a phone the rows turn into blocks, and display: block takes the table roles away, so they are spelled out.
  return <Card className="min-w-0 p-5 sm:p-6">
    <h2 className="mb-3 text-lg font-semibold text-[var(--workspace-ink)]">{t('messaging.kindsTitle')}</h2>
    {messagesOff && <p className="mb-4 rounded-xl bg-[var(--tint-amber)] p-4 text-sm text-[var(--tint-amber-ink)]">
      {t('messageRoutes.messagesOff')}{' '}
      <Link to="/app/notifications" className="font-medium underline underline-offset-4">{t('messageRoutes.messagesOffLink')}</Link>
    </p>}
    <form onSubmit={submit}>
      {editable.length > 0 && <label className="mb-4 flex max-w-md flex-col gap-2 text-sm font-medium text-[var(--workspace-ink)]">
        {t('messageRoutes.plan')}
        <Select className="text-ellipsis max-sm:px-3 max-sm:text-[13px]" value={plan} disabled={save.isPending}
          onChange={(event) => pickPlan(event.target.value as Plan)}>
          {plan === 'mixed' && <option value="mixed" disabled>{t('messageRoutes.plan.mixed')}</option>}
          {PLANS.map((option) => <option key={option} value={option}>{t(`messageRoutes.plan.${option}`)}</option>)}
        </Select>
      </label>}
      <table role="table" className="block w-full text-left text-sm sm:table">
        <thead role="rowgroup" className="max-sm:sr-only">
          <tr role="row">
            <th role="columnheader" className="py-2 pr-4">{t('messaging.kind')}</th>
            <th role="columnheader" className="py-2 pr-4">{t('messaging.purpose')}</th>
            <th role="columnheader" className={`py-2 ${routes ? 'sm:w-1/2' : ''}`}>{t('messaging.channels')}</th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="block sm:table-row-group">
          {(routes?.items ?? kinds).map((kind) => (
            <tr role="row" key={kind.kind} className="block border-t border-[var(--workspace-line)] py-3 sm:table-row sm:py-0">
              <td role="cell" className="block font-medium text-[var(--workspace-ink)] sm:table-cell sm:py-3 sm:pr-4">{kindName(kind.kind)}</td>
              <td role="cell" className="block text-[var(--workspace-muted)] sm:table-cell sm:py-3 sm:pr-4">
                {kind.purpose === 'marketing' ? t('messaging.purpose.marketing') : t('messaging.purpose.service')}
              </td>
              <td role="cell" className="mt-2 block text-[var(--workspace-ink)] sm:mt-0 sm:table-cell sm:py-2">
                {channelsCell(kind, items.find((item) => item.kind === kind.kind))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editable.length > 0 && <div className="mt-2 grid gap-4 border-t border-[var(--workspace-line)] pt-4">
        {(blocks.length > 0 || offersWhatsapp) && <div className="grid gap-2 text-sm">
          {blocks.map((block) => <p key={block} id={`${id}-${block}`} className="text-[var(--tint-amber-ink)]">
            {t(`messageRoutes.note.${block}`)} {wayOut[block]}
          </p>)}
          {offersWhatsapp && <p className="text-[var(--workspace-muted)]">{t('messageRoutes.whatsappHint')} {connect}</p>}
        </div>}
        <Forecast items={editable.map((item) => ({ ...item, route: chosen(item) }))} sms={sms} />
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" className="max-sm:w-full" disabled={!dirty || save.isPending}>
            {save.isPending ? t('common.saving') : t('common.save')}
          </Button>
          <span role="status" className="text-sm text-[var(--tint-green-ink)]">{save.isSuccess && !dirty ? t('messageRoutes.saved') : ''}</span>
        </div>
        {save.isError && <p role="alert" className="text-sm text-[var(--tint-red-ink)]">
          {apiErrorMessage(save.error, t('messageRoutes.saveFailed'))}
        </p>}
      </div>}
    </form>
  </Card>
}

function Forecast({ items, sms }: { items: Item[]; sms?: SmsState }) {
  const { t, locale } = useTranslation()
  const count = new Intl.NumberFormat(locale)
  const monthly = items.reduce((sum, item) =>
    sum + (item.route === 'sms' ? item.messages_30d ?? 0 : item.route === 'sms_backup' ? item.unreachable_30d ?? 0 : 0), 0)

  const left = sms && !sms.own_account ? sms.parts_left : 0
  const lasts = () => {
    const days = Math.floor((left / monthly) * 30)
    const text = days < 1 ? t('messageRoutes.lastsLess')
      : days > 365 ? t('messageRoutes.lastsYear')
        : t('messageRoutes.lasts').replace('{time}', days < 60 ? formatDays(days, locale) : formatMonths(Math.floor(days / 30), locale))
    return text.replace('{left}', count.format(left))
  }

  return <div className="rounded-xl bg-[var(--workspace-fill)] p-4">
    <div role="status" aria-label={t('messageRoutes.forecast')} className="text-[var(--workspace-ink)]">
      {monthly > 0 ? <>
        <p className="text-base font-semibold">{t('messageRoutes.perMonth').replace('{n}', count.format(monthly))}</p>
        {left > 0 && <p className="mt-1 text-sm">{lasts()}</p>}
      </> : <p className="text-sm font-medium">{t(items.some((item) => usesSms(item.route ?? null)) ? 'messageRoutes.zeroSms' : 'messageRoutes.noSms')}</p>}
    </div>
    <p className="mt-2 text-[13px] text-[var(--workspace-muted)]">{t('messageRoutes.estimate')}</p>
  </div>
}
