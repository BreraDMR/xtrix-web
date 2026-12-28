import VisitTipField from './VisitTipField'
import VisitPriceCorrection from './VisitPriceCorrection'
import VisitSettlement from './VisitSettlement'
import VisitHistory from './visits/VisitHistory'
import ClientCombobox from './visits/ClientCombobox'
import { useState, useEffect, useId, useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import { chainMinutes } from '../utils/chainLayout'
import api from '../api/client'
import FormError from './FormError'
import { apiErrorCode, apiErrorMessage, apiFormErrors } from '../api/errors'
import type { ClientLoyaltyBalance, ClientOut, ClientPage, GiftCertificateDetailOut, Schema, ServiceOut, ServiceSpecialistOut, VisitOut, VisitSeriesOut } from '../api/types'
import { fetchAllServices } from '../api/services'
import { allPages } from '../api/allPages'
import QueryError from './QueryError'
import { useAuthStore } from '../store/authStore'
import { useBusinessCurrency } from '../hooks/useBusinessCurrency'
import { useMyBusiness } from '../hooks/useMyBusiness'
import { isoToZonedWallTime, zonedWallTimeToIso } from '../utils/dates'
import { featureIsOn, useFeatures } from '../hooks/useFeatures'
import { formatCurrency } from '../utils/currency'
import LoadingSpinner from './LoadingSpinner'
import QuestionnaireAnswers from './clients/QuestionnaireAnswers'
import { useMyPermissions } from '../hooks/useMyPermissions'
import VisitWork from './work/VisitWork'
import { useTranslation } from '../hooks/useTranslation'
import Button from '../ui/Button'
import { LuChevronDown } from 'react-icons/lu'
import { useFeatureOn } from '../hooks/useFeatures'
import { clearVisitDraft, loadVisitDraft, saveVisitDraft, type VisitDraft } from './visitDraft'

interface VisitFormProps {
  visitId?: number
  // gets the saved visit, so the caller can say what happened and offer the next step
  onSuccess: (visit?: VisitOut) => void
  onCancel: () => void
  initialDateStart?: Date
  initialDateEnd?: Date
}

interface VisitData {
  client_id: number
  specialist_id: number
  service_id?: number
  date_start: string
  date_end?: string
  service_name?: string
  note?: string
  price?: number
  status: string
  payment_method?: string
}

interface VisitItemDraft {
  service_id?: number
  specialist_id?: number
  service_name?: string
  duration_minutes?: number
  price?: number
  // "four hands": runs together with the row before it, with another specialist
  parallel?: boolean
  specialists: ServiceSpecialistOut[]
}

type ClientSearchOut = Schema<'ClientSearchOut'>
// a pick from the search (ClientSearchOut, with the medical summary) or from our own list (ClientOut)
type SelectedClient = Pick<ClientOut, 'id' | 'full_name' | 'contact_phone' | 'contact_email'> & {
  basic_medical_info?: ClientSearchOut['basic_medical_info']
}

const PHONE_RE = /^[+]?[0-9\s\-()]+$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// who can take the service: its specialists, or at least the one it belongs to
function specialistsFor(service: ServiceOut): ServiceSpecialistOut[] {
  if (service.specialists?.length) return service.specialists
  return [{ id: service.specialist_id, full_name: service.specialist?.full_name ?? '' }]
}

type VisitInstant = { wall: string; iso: string }

// W16: the form speaks the salon's wall-clock time, like the calendar, whatever zone the browser is in
function zonedWall(iso: string, timeZone: string): string {
  const { day, time } = isoToZonedWallTime(iso, timeZone)
  return `${day}T${time}`
}

function visitInstant(date: Date, timeZone: string): VisitInstant {
  const iso = date.toISOString()
  return { wall: zonedWall(iso, timeZone), iso }
}

function resolveVisitInstant(wall: string, saved: VisitInstant | null, timeZone: string): Date {
  if (saved?.wall === wall) return new Date(saved.iso)
  const match = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/.exec(wall)
  if (!match) return new Date(NaN)
  const iso = zonedWallTimeToIso(match[1], match[2], timeZone)
  // a time the spring clock change skips doesn't exist in the salon
  if (!Number.isFinite(new Date(iso).getTime()) || zonedWall(iso, timeZone) !== wall) return new Date(NaN)
  return new Date(iso)
}

const VISIT_FIELDS = ['client_id', 'service_id', 'specialist_id', 'service_name', 'date_start', 'date_end', 'price', 'status', 'payment_method', 'note']

// XT-1169: one per visit form; a create sent again after a lost answer gets back the visit already made
function newVisitRequestKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return `visit-${crypto.randomUUID()}`
  return `visit-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`
}

function newGiftRequestKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `redeem-${crypto.randomUUID()}`
  }
  return `redeem-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`
}

export default function VisitForm({ visitId, onSuccess, onCancel, initialDateStart, initialDateEnd }: VisitFormProps) {
  const { t } = useTranslation()
  const { user: currentUser } = useAuthStore()
  // a role that only views visits (I1): the API refuses the save, so don't offer it
  const isStaff = currentUser?.role === 'employee' || (currentUser?.role === 'specialist' && !!currentUser.employer_id)
  const myPermissions = useMyPermissions(currentUser?.id, isStaff).data
  const viewOnly = isStaff && !!myPermissions?.role && myPermissions.sections?.visits !== 'edit'
  const currency = useBusinessCurrency()
  const { data: business } = useMyBusiness()
  const browserZone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const timeZone = business?.timezone || browserZone
  const submitting = useRef(false)
  const [loading, setLoading] = useState(false)
  const [formError, setFormError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [savedWithLoyaltyError, setSavedWithLoyaltyError] = useState(false)
  const [savedWithGiftError, setSavedWithGiftError] = useState(false)
  // W81: the api refused a new price because the visit already has money on it
  const [priceCorrectionNeeded, setPriceCorrectionNeeded] = useState(false)
  // H1: a new visit can repeat; an existing one may belong to a series
  const [repeat, setRepeat] = useState<'' | 'day' | 'week' | 'week2'>('')
  const seriesOn = useFeatureOn('visit_series')
  const [repeatCount, setRepeatCount] = useState('4')
  const [seriesNote, setSeriesNote] = useState<string | null>(null)
  const [seriesId, setSeriesId] = useState<number | null>(null)
  const [seriesCancelling, setSeriesCancelling] = useState(false)
  const [giftLookupCode, setGiftLookupCode] = useState('')
  const [giftCode, setGiftCode] = useState('')
  const [giftCertificate, setGiftCertificate] = useState<GiftCertificateDetailOut | null>(null)
  const [giftAmount, setGiftAmount] = useState('')
  const [giftError, setGiftError] = useState('')
  const [lookingUpGift, setLookingUpGift] = useState(false)
  const [retryingGift, setRetryingGift] = useState(false)
  const giftRequestKey = useRef('')
  const lastSavedVisitId = useRef<number | null>(null)
  const visitRequestKey = useRef(newVisitRequestKey())
  const visitSaved = useRef(false)
  const savedVisit = useRef<VisitOut | undefined>(undefined)
  const uid = useId()
  const fid = (name: string) => `${uid}-${name}`
  const errorId = fid('error')
  const footer = useRef<HTMLDivElement>(null)
  // which field our own check refused - it gets marked and focused, the message goes under it
  const [invalidField, setInvalidField] = useState<string | null>(null)
  const [moreOpen, setMoreOpen] = useState(false)
  const [clients, setClients] = useState<ClientOut[]>([])
  // loading from the first render: a field that is open for a moment and then locks drops what was being typed
  const [clientsLoading, setClientsLoading] = useState(true)
  const [clientsFailed, setClientsFailed] = useState(false)
  const [servicesLoading, setServicesLoading] = useState(false)
  const [servicesFailed, setServicesFailed] = useState(false)
  const [serviceDetailsLoading, setServiceDetailsLoading] = useState(false)
  const serviceRequest = useRef(0)
  const [services, setServices] = useState<ServiceOut[]>([])
  const [availableSpecialists, setAvailableSpecialists] = useState<ServiceSpecialistOut[]>([])
  const [itemsMode, setItemsMode] = useState(false)
  const [items, setItems] = useState<VisitItemDraft[]>([])
  const initialItems = useRef<Pick<VisitItemDraft, 'service_id' | 'specialist_id' | 'parallel'>[] | null>(null)
  const existingPricesUnknown = useRef(false)
  // XT-1152: what is typed in the client field; a pick fills it with the client's name
  const [clientText, setClientText] = useState('')
  const [selectedClient, setSelectedClient] = useState<SelectedClient | null>(null)
  // a name nobody has: the client is created together with the visit
  const [newClientName, setNewClientName] = useState<string | null>(null)
  const [newClientPhone, setNewClientPhone] = useState('')
  
  // datetime-local cannot distinguish the two copies of an autumn hour.
  const initialStart = useRef(initialDateStart ?? new Date(Math.floor(Date.now() / 60000) * 60000))
  const startInstant = useRef<VisitInstant | null>(visitInstant(initialStart.current, timeZone))
  const endInstant = useRef<VisitInstant | null>(initialDateEnd ? visitInstant(initialDateEnd, timeZone) : null)

  const [formData, setFormData] = useState<VisitData>(() => ({
    client_id: 0,
    // without a service to pick a specialist from, the visit is yours
    specialist_id: currentUser?.id ?? 0,
    date_start: startInstant.current!.wall,
    date_end: endInstant.current?.wall,
    status: 'planned',
  }))
  
  // the salon's zone can arrive after the first render: times nobody has edited yet move to it
  const shownZone = useRef(timeZone)
  useEffect(() => {
    if (shownZone.current === timeZone) return
    shownZone.current = timeZone
    const start = startInstant.current
    const end = endInstant.current
    setFormData((prev) => {
      const next = { ...prev }
      if (start && prev.date_start === start.wall) {
        startInstant.current = visitInstant(new Date(start.iso), timeZone)
        next.date_start = startInstant.current.wall
      }
      if (end && prev.date_end === end.wall) {
        endInstant.current = visitInstant(new Date(end.iso), timeZone)
        next.date_end = endInstant.current.wall
      }
      return next
    })
  }, [timeZone])

  // once the person touches the form again, the old mark goes; the message on top stays till the next try
  useEffect(() => { setInvalidField(null) }, [formData, newClientName])

  // XT-1170: a new visit being typed is kept in the tab; a session that runs out does not lose it
  const [draft, setDraft] = useState<VisitDraft<VisitData, SelectedClient, VisitItemDraft> | null>(
    () => visitId ? null : loadVisitDraft<VisitData, SelectedClient, VisitItemDraft>(currentUser?.id))
  useEffect(() => {
    // the draft on offer stays as it is until it is restored or discarded
    if (visitId || draft || visitSaved.current || !currentUser?.id) return
    const entered = formData.client_id || newClientName || clientText.trim() || formData.note?.trim()
      || formData.service_id || items.length
    if (!entered) return
    saveVisitDraft({
      userId: currentUser.id, savedAt: Date.now(), formData, clientText, newClientName, newClientPhone, itemsMode, items,
      // the medical summary of a client is not kept outside the form
      client: selectedClient ? { id: selectedClient.id, full_name: selectedClient.full_name,
        contact_phone: selectedClient.contact_phone, contact_email: selectedClient.contact_email } : null,
    })
  }, [visitId, draft, currentUser?.id, formData, selectedClient, clientText, newClientName, newClientPhone, itemsMode, items])
  const restoreDraft = () => {
    if (!draft) return
    setFormData(draft.formData)
    setSelectedClient(draft.client)
    setClientText(draft.clientText)
    setNewClientName(draft.newClientName)
    setNewClientPhone(draft.newClientPhone)
    setItemsMode(draft.itemsMode)
    setItems(draft.items)
    setDraft(null)
    // the specialists of the service come with its details
    if (draft.formData.service_id && !draft.itemsMode) void handleServiceChange(String(draft.formData.service_id))
  }
  const discardDraft = () => {
    clearVisitDraft()
    setDraft(null)
  }

  const [pointsToUse, setPointsToUse] = useState<number>(0)
  const [cashbackToUse, setCashbackToUse] = useState<number>(0)
  // I6a: a salon promo code, applied to the saved visit before the bonuses (they share one cap)
  const [promoCode, setPromoCode] = useState('')
  const { data: features } = useFeatures()
  const loyaltyOn = featureIsOn(features, 'loyalty')
  
  const currentClientId = formData.client_id || selectedClient?.id
  // the client list carries the no-show counters, so staff see them before booking
  const clientAttendance = clients.find((client) => client.id === currentClientId)?.attendance
  const { data: clientBalance } = useQuery({
    queryKey: ['client-loyalty-balance', currentClientId],
    queryFn: async () => {
      if (!currentClientId) return null
      try {
        const { data } = await api.get<ClientLoyaltyBalance>(`/loyalty/balance/${currentClientId}`)
        return data
      } catch {
        // no balance yet (404) or no loyalty program - just don't offer points
        return null
      }
    },
    enabled: !!currentClientId,
    retry: false,
  })

  useEffect(() => {
    loadClients()
    loadServices()
    if (visitId) {
      loadVisit()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- loaders are plain functions, rerun only on these
  }, [visitId])
  
  useEffect(() => {
    setPointsToUse(0)
    setCashbackToUse(0)
  }, [currentClientId])

  const loadClients = async () => {
    setClientsLoading(true)
    setClientsFailed(false)
    setClients([])
    try {
      const items = await allPages<ClientOut>(async page => (await api.get<ClientPage>('/clients/', {
        params: { page, per_page: 100 },
      })).data)
      setClients(items)
    } catch (error) {
      console.error('Failed to load clients:', error)
      setClientsFailed(true)
    } finally {
      setClientsLoading(false)
    }
  }

  const pickClient = (client: ClientOut) => {
    setSelectedClient(client)
    setClientText(client.full_name)
    setNewClientName(null)
    setFormData((prev) => ({ ...prev, client_id: client.id }))
    // found by a whole phone or email: the API adds the medical summary, as the search always did.
    // A name is matched only in your own list, never searched for.
    const q = clientText.trim()
    if (!PHONE_RE.test(q) && !EMAIL_RE.test(q)) return
    api.get<ClientSearchOut>('/clients/search', { params: PHONE_RE.test(q) ? { phone: q } : { email: q } })
      .then(({ data }) => { if (data.id === client.id) setSelectedClient(data) })
      .catch(() => { /* the summary is extra; the pick stands without it */ })
  }

  const typeClient = (text: string) => {
    setClientText(text)
    setSelectedClient(null)
    setNewClientName(null)
    setFormData((prev) => (prev.client_id ? { ...prev, client_id: 0 } : prev))
  }

  const loadServices = async () => {
    setServicesLoading(true)
    setServicesFailed(false)
    setServices([])
    try {
      setServices(await fetchAllServices())
    } catch (error) {
      console.error('Failed to load services:', error)
      setServicesFailed(true)
    } finally {
      setServicesLoading(false)
    }
  }

  // only the newest load fills the form, a late older one would wipe what is already typed
  const visitLoad = useRef(0)
  const loadVisit = async () => {
    const load = ++visitLoad.current
    try {
      const { data } = await api.get<VisitOut>(`/visits/${visitId}`)
      if (load !== visitLoad.current) return
      // Null can mean redacted, so don't replace an unknown saved price from the catalogue.
      existingPricesUnknown.current = data.price == null || Boolean(data.items?.some(item => item.price == null))
      setSeriesId(data.series_id ?? null)
      initialItems.current = null
      setItems([])
      setItemsMode(false)
      startInstant.current = data.date_start ? visitInstant(new Date(data.date_start), timeZone) : null
      endInstant.current = data.date_end ? visitInstant(new Date(data.date_end), timeZone) : null
      setFormData({
        client_id: data.client_id,
        specialist_id: data.specialist_id,
        service_id: data.service_id ?? undefined,
        service_name: data.service_name ?? undefined,
        note: data.note ?? undefined,
        price: data.price ?? undefined,
        payment_method: data.payment_method ?? undefined,
        status: data.status ?? 'planned',
        date_start: startInstant.current?.wall ?? '',
        date_end: endInstant.current?.wall ?? '',
      })
      
      if (data.service_id) {
        try {
          const { data: serviceDetails } = await api.get<ServiceOut>(`/services/${data.service_id}`)
          if (serviceDetails.specialists?.length) {
            setAvailableSpecialists(serviceDetails.specialists)
          }
        } catch (error) {
          console.error('Failed to load service specialists:', error)
        }
      }

      if (Array.isArray(data.items) && data.items.length > 1) {
        const drafts = await Promise.all(
          data.items.map(async (item: { service_id?: number | null; specialist_id?: number | null; service_name?: string | null; duration_minutes?: number; price?: number | null; parallel?: boolean }) => {
            let specialists: ServiceSpecialistOut[] = []
            if (item.service_id) {
              try {
                const { data: serviceDetails } = await api.get<ServiceOut>(`/services/${item.service_id}`)
                specialists = specialistsFor(serviceDetails)
              } catch (error) {
                console.error('Failed to load service specialists:', error)
              }
            }
            if (!specialists.length && item.specialist_id) {
              specialists = [{ id: item.specialist_id, full_name: '' }]
            }
            return {
              service_id: item.service_id ?? undefined,
              specialist_id: item.specialist_id ?? specialists[0]?.id ?? data.specialist_id,
              service_name: item.service_name ?? undefined,
              duration_minutes: item.duration_minutes,
              price: item.price ?? undefined,
              parallel: Boolean(item.parallel),
              specialists,
            }
          }),
        )
        initialItems.current = drafts.map(({ service_id, specialist_id, parallel }) => ({ service_id, specialist_id, parallel }))
        setItems(drafts)
        setItemsMode(true)
      }
    } catch (error) {
      console.error('Failed to load visit:', error)
    }
  }

  const calculateDateEnd = (dateStart: string, durationMinutes: number | null | undefined, remember = false): string | undefined => {
    if (!dateStart || !durationMinutes) return undefined
    
    try {
      const start = resolveVisitInstant(dateStart, startInstant.current, timeZone)
      if (isNaN(start.getTime())) return undefined

      const end = new Date(start.getTime() + durationMinutes * 60 * 1000)
      const wall = zonedWall(end.toISOString(), timeZone)
      if (remember) endInstant.current = { wall, iso: end.toISOString() }
      return wall
    } catch (error) {
      console.error('Error calculating date_end:', error)
      return undefined
    }
  }

  const itemsComplete = items.length > 0 && items.every((item) => item.service_id && item.duration_minutes && item.specialist_id)
  const itemsTotalMinutes = chainMinutes(items.map((item) => ({ duration: item.duration_minutes ?? 0, parallel: item.parallel })))
  const itemsHavePrice = items.every((item) => item.price !== undefined && item.price !== null)
  const itemsTotalPrice = items.reduce((sum, item) => sum + (item.price ?? 0), 0)
  const chainEnd = itemsMode && itemsTotalMinutes > 0 ? calculateDateEnd(formData.date_start, itemsTotalMinutes) : undefined
  const payableTotal = itemsMode ? (itemsHavePrice ? itemsTotalPrice : undefined) : formData.price
  const visitServiceIds = (itemsMode
    ? items.map((item) => item.service_id)
    : [formData.service_id]
  ).filter((id): id is number => id != null)
  const giftScopeIds = giftCertificate?.service_ids ?? []
  const giftScopeMismatch =
    giftScopeIds.length > 0 &&
    (visitServiceIds.length === 0 || !visitServiceIds.every((id) => giftScopeIds.includes(id)))
  const giftMoneyMax = giftCertificate?.kind === 'money'
    ? Math.min(
        giftCertificate.money_balance,
        payableTotal != null ? payableTotal : giftCertificate.money_balance,
      )
    : 0
  const giftPreview = giftCertificate
    ? giftCertificate.kind === 'package'
      ? payableTotal ?? 0
      : Math.min(giftMoneyMax, giftAmount ? Number(giftAmount) : giftMoneyMax)
    : 0
  const amountDue = giftCertificate
    ? Math.max(0, (payableTotal ?? 0) - giftPreview)
    : payableTotal

  const addItem = () => {
    if (!itemsMode) {
      const selected = services.find((service) => service.id === formData.service_id)
      const specialists = selected
        ? specialistsFor({ ...selected, specialists: selected.specialists ?? null })
        : availableSpecialists
      const specialistId = specialists.some((person) => person.id === formData.specialist_id)
        ? formData.specialist_id
        : specialists[0]?.id ?? formData.specialist_id
      const first: VisitItemDraft = {
        service_id: selected?.id,
        specialist_id: specialistId,
        service_name: selected?.name ?? formData.service_name,
        duration_minutes: selected?.duration_minutes ?? undefined,
        price: formData.price,
        specialists,
      }
      setItems(selected ? [first, { specialist_id: specialistId, specialists: [] }] : [first])
      setItemsMode(true)
      setFieldErrors({})
      return
    }
    setItems((previous) => [
      ...previous,
      { specialist_id: formData.specialist_id, specialists: [] },
    ])
  }

  const handleItemServiceChange = async (index: number, rawServiceId: string) => {
    const serviceId = rawServiceId ? parseInt(rawServiceId) : undefined
    if (!serviceId) {
      setItems((previous) => previous.map((item, position) => position === index
        ? { specialist_id: item.specialist_id, specialists: [] }
        : item))
      return
    }

    const selected = services.find((service) => service.id === serviceId)
    let specialists = selected
      ? specialistsFor({ ...selected, specialists: selected.specialists ?? null })
      : []
    if (selected) {
      try {
        const { data: serviceDetails } = await api.get<ServiceOut>(`/services/${serviceId}`)
        specialists = specialistsFor(serviceDetails)
      } catch (error) {
        console.error('Failed to load service specialists:', error)
      }
    }

    setItems((previous) => previous.map((item, position) => {
      if (position !== index) return item
      const sameService = serviceId === item.service_id
      const preferred = item.specialist_id && specialists.some((person) => person.id === item.specialist_id)
        ? item.specialist_id
        : specialists.some((person) => person.id === formData.specialist_id)
          ? formData.specialist_id
          : specialists[0]?.id ?? item.specialist_id
      return {
        service_id: serviceId,
        specialist_id: preferred,
        service_name: sameService ? item.service_name : selected?.name ?? item.service_name,
        duration_minutes: sameService ? item.duration_minutes : selected?.duration_minutes ?? undefined,
        price: sameService ? item.price : existingPricesUnknown.current ? undefined : selected?.price ?? undefined,
        specialists,
      }
    }))
  }

  const moveItem = (index: number, delta: number) => {
    const target = index + delta
    if (target < 0 || target >= items.length) return
    setItems((previous) => {
      const next = [...previous]
      ;[next[index], next[target]] = [next[target], next[index]]
      return next
    })
  }

  const removeItem = (index: number) => {
    if (items.length <= 1) return
    setItems((previous) => previous.filter((_, position) => position !== index))
  }

  const handleServiceChange = async (serviceId: string) => {
    const selectedServiceId = serviceId ? parseInt(serviceId) : undefined
    const selectedService = services.find(s => s.id === selectedServiceId)
    const request = ++serviceRequest.current

    // Everything the list already knows goes in at once: the choice must not wait for the details
    // request, and fields changed while it runs must not be overwritten by a stale copy of the form.
    setFormData((prev) => {
      const previous = services.find(s => s.id === prev.service_id)
      const updates: Partial<VisitData> = { service_id: selectedServiceId }
      if (selectedService) {
        if (selectedService.price != null && prev.price === undefined && !existingPricesUnknown.current) {
          updates.price = selectedService.price
        }
        if (selectedService.name && (!prev.service_name || prev.service_name === previous?.name)) {
          updates.service_name = selectedService.name
        }
        if (selectedService.duration_minutes && prev.date_start) {
          const calculatedDateEnd = calculateDateEnd(prev.date_start, selectedService.duration_minutes, true)
          if (calculatedDateEnd) {
            updates.date_end = calculatedDateEnd
          }
        }
      } else {
        if (!prev.service_name || prev.service_name === previous?.name) {
          updates.service_name = undefined
        }
        if (!prev.price || prev.price === previous?.price) {
          updates.price = undefined
        }
      }
      return { ...prev, ...updates }
    })

    if (!selectedService) {
      setServiceDetailsLoading(false)
      setAvailableSpecialists([])
      return
    }

    setServiceDetailsLoading(true)
    let specialists: ServiceSpecialistOut[]
    try {
      const { data: serviceDetails } = await api.get<ServiceOut>(`/services/${selectedServiceId}`)
      specialists = specialistsFor(serviceDetails)
    } catch (error) {
      console.error('Failed to load service specialists:', error)
      // the list item has the service's own specialist too
      specialists = specialistsFor({ ...selectedService, specialists: null })
    }
    // a later choice wins over an answer that came back late
    if (request !== serviceRequest.current) return
    setAvailableSpecialists(specialists)
    setFormData((prev) => specialists.find((s) => s.id === prev.specialist_id)
      ? prev
      : { ...prev, specialist_id: specialists[0].id })
    setServiceDetailsLoading(false)
  }

  const handleDateStartChange = (dateStart: string) => {
    startInstant.current = null
    const updates: Partial<VisitData> = { date_start: dateStart }

    setFormData((prev) => {
      const selectedService = prev.service_id ? services.find(s => s.id === prev.service_id) : undefined
      if (selectedService?.duration_minutes) {
        const calculatedDateEnd = calculateDateEnd(dateStart, selectedService.duration_minutes, true)
        if (calculatedDateEnd) {
          return { ...prev, ...updates, date_end: calculatedDateEnd }
        }
      }
      return { ...prev, ...updates }
    })
  }

  const resetGift = () => {
    setGiftCertificate(null)
    setGiftCode('')
    setGiftLookupCode('')
    setGiftAmount('')
    setGiftError('')
    giftRequestKey.current = ''
  }

  const lookupGift = async () => {
    const code = giftLookupCode.trim()
    if (!code || lookingUpGift) return
    setLookingUpGift(true)
    setGiftError('')
    try {
      const { data } = await api.get<GiftCertificateDetailOut>('/businesses/me/gift-certificates/lookup', {
        params: { code },
      })
      const usable =
        data.status === 'active' &&
        (data.kind === 'money' ? data.money_balance > 0 : data.visits_remaining > 0)
      if (!usable) {
        setGiftCertificate(null)
        setGiftCode('')
        setGiftError(t('gift.unusable'))
        return
      }
      setGiftCertificate(data)
      setGiftCode(code)
      setGiftAmount('')
      giftRequestKey.current = newGiftRequestKey()
      setPointsToUse(0)
      setCashbackToUse(0)
    } catch (error) {
      setGiftCertificate(null)
      setGiftCode('')
      setGiftError(apiErrorMessage(error, t('gift.notFound')))
    } finally {
      setLookingUpGift(false)
    }
  }

  const redeemGift = async (savedVisitId: number) => {
    if (!giftRequestKey.current) giftRequestKey.current = newGiftRequestKey()
    await api.post('/businesses/me/gift-certificates/redeem', {
      code: giftCode,
      visit_id: savedVisitId,
      amount: giftCertificate?.kind === 'money' && giftAmount ? Number(giftAmount) : undefined,
      request_key: giftRequestKey.current,
    })
  }

  const retryGift = async () => {
    const savedVisitId = lastSavedVisitId.current
    if (!savedVisitId || !giftCertificate) return
    setRetryingGift(true)
    setFormError('')
    try {
      await redeemGift(savedVisitId)
      onSuccess(savedVisit.current)
    } catch (error) {
      setFormError(apiErrorMessage(error, t('gift.applyError')))
    } finally {
      setRetryingGift(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (clientsLoading || clientsFailed || servicesLoading || servicesFailed || serviceDetailsLoading) return
    if (submitting.current || visitSaved.current) return
    setFormError('')
    setFieldErrors({})
    setInvalidField(null)
    const refuse = (message: string, field?: string) => {
      setFormError(message)
      if (!field) return
      setInvalidField(field)
      const target = document.getElementById(fid(field))
      target?.focus()
      // the side panel scrolls on its own, focus alone left the field off screen on a phone
      target?.scrollIntoView?.({ block: 'center' })
    }
    if (itemsMode && !itemsComplete) {
      setFormError(t('visits.itemsIncomplete'))
      return
    }
    if (!Number.isFinite(resolveVisitInstant(formData.date_start, startInstant.current, timeZone).getTime()) ||
        (!itemsMode && formData.date_end && !Number.isFinite(resolveVisitInstant(formData.date_end, endInstant.current, timeZone).getTime()))) {
      refuse(t('validation.localTime'),
        Number.isFinite(resolveVisitInstant(formData.date_start, startInstant.current, timeZone).getTime()) ? 'date_end' : 'date_start')
      return
    }
    if (!itemsMode && formData.date_end && (!Number.isFinite(resolveVisitInstant(formData.date_end, endInstant.current, timeZone).getTime()) || resolveVisitInstant(formData.date_end, endInstant.current, timeZone) <= resolveVisitInstant(formData.date_start, startInstant.current, timeZone))) {
      refuse(t('validation.visitEnd'), 'date_end')
      return
    }
    if (!itemsMode && formData.price !== undefined && (!Number.isFinite(formData.price) || formData.price < 0)) {
      refuse(t('validation.price'), 'price')
      return
    }
    if (giftCertificate) {
      if (giftScopeMismatch) {
        refuse(t('gift.scopeMismatch'), 'gift')
        return
      }
      if (giftCertificate.kind === 'money' && giftAmount) {
        const parsed = Number(giftAmount)
        if (
          !Number.isFinite(parsed) ||
          parsed <= 0 ||
          parsed > giftCertificate.money_balance ||
          (payableTotal != null && parsed > payableTotal)
        ) {
          refuse(t('gift.amountTooHigh'), 'gift_amount')
          return
        }
      }
    }
    if (!formData.client_id && !newClientName) {
      refuse(t('visits.selectClient'), 'client_id')
      return
    }
    submitting.current = true
    setLoading(true)

    try {
      let clientId = formData.client_id
      if (!clientId && newClientName) {
        // created once: a failed visit save keeps this client picked for the next try
        const { data: created } = await api.post<ClientOut>('/clients/', {
          full_name: newClientName,
          ...(newClientPhone.trim() ? { contact_phone: newClientPhone.trim() } : {}),
        })
        setClients((prev) => [...prev, created])
        setNewClientName(null)
        setSelectedClient(created)
        setClientText(created.full_name)
        clientId = created.id
        setFormData((prev) => ({ ...prev, client_id: created.id }))
      }
      const itemPayload = items.map((item, index) => ({
        service_id: item.service_id!,
        specialist_id: item.specialist_id,
        ...(index > 0 && item.parallel ? { parallel: true } : {}),
      }))
      // Unchanged items must keep their saved prices, not today's catalogue prices.
      const itemsChanged = !initialItems.current || initialItems.current.length !== itemPayload.length ||
        itemPayload.some((item, index) => item.service_id !== initialItems.current![index].service_id ||
          item.specialist_id !== initialItems.current![index].specialist_id ||
          Boolean(item.parallel) !== Boolean(initialItems.current![index].parallel))
      const { price, payment_method, ...details } = formData
      const payment = payment_method !== undefined ? { payment_method } : {}
      const draftPayload = itemsMode
        ? {
            client_id: clientId,
            specialist_id: itemPayload[0].specialist_id,
            date_start: resolveVisitInstant(formData.date_start, startInstant.current, timeZone).toISOString(),
            status: formData.status,
            note: formData.note,
            ...(formData.status === 'completed' ? payment : {}),
            ...(itemsChanged ? { items: itemPayload } : {}),
          }
        : {
            ...details,
            client_id: clientId,
            ...(price !== undefined ? { price } : {}),
            ...payment,
            date_start: resolveVisitInstant(formData.date_start, startInstant.current, timeZone).toISOString(),
            date_end: formData.date_end ? resolveVisitInstant(formData.date_end, endInstant.current, timeZone).toISOString() : undefined,
          }

      const submitData = Object.fromEntries(Object.entries(draftPayload).filter(([, value]) => value !== undefined))

      let savedVisitId = visitId
      if (visitId) {
        const { data } = await api.put<VisitOut>(`/visits/${visitId}`, submitData)
        savedVisitId = data.id || visitId
        savedVisit.current = data
      } else if (repeat) {
        const { data: series } = await api.post<VisitSeriesOut>('/visits/series', {
          visit: { ...submitData, client_request_id: visitRequestKey.current }, every: repeat === 'day' ? 'day' : 'week', interval: repeat === 'week2' ? 2 : 1,
          count: Math.min(52, Math.max(2, Number.parseInt(repeatCount, 10) || 2)),
        })
        savedVisitId = series.created[0]
        savedVisit.current = (await api.get<VisitOut>(`/visits/${savedVisitId}`)).data
        if (series.skipped.length) {
          // the booked ones stay; say which times were taken before closing
          visitSaved.current = true
          clearVisitDraft()
          setSeriesNote(t('visits.seriesSkipped')
            .replace('{booked}', String(series.created.length))
            .replace('{dates}', series.skipped.map(item => { const { day, time } = isoToZonedWallTime(item.date_start, timeZone); return `${day.split('-').reverse().join('.')} ${time}` }).join(', ')))
          return
        }
      } else {
        const { data } = await api.post<VisitOut>('/visits/', { ...submitData, client_request_id: visitRequestKey.current })
        savedVisitId = data.id
        savedVisit.current = data
      }
      
      if (savedVisitId == null) throw new Error('Visit was saved without an id')
      visitSaved.current = true
      clearVisitDraft()
      lastSavedVisitId.current = savedVisitId
      if (giftCertificate) {
        try {
          await redeemGift(savedVisitId)
        } catch (error) {
          console.error('Error applying gift certificate:', error)
          setFormError(apiErrorMessage(error, t('gift.applyError')))
          setSavedWithGiftError(true)
          return
        }
      } else if (clientId && (promoCode.trim() || pointsToUse > 0 || cashbackToUse > 0)) {
        try {
          if (promoCode.trim()) {
            await api.post('/loyalty/promo-codes/apply', { code: promoCode.trim(), visit_id: savedVisitId, client_id: clientId })
          }
          if (pointsToUse > 0 || cashbackToUse > 0) await api.post('/loyalty/use-points', {
            points_to_use: pointsToUse > 0 ? pointsToUse : undefined,
            cashback_to_use: cashbackToUse > 0 ? cashbackToUse : undefined,
            visit_id: savedVisitId,
          }, { params: { client_id: clientId } })
        } catch (error) {
          console.error('Error using loyalty points:', error)
          setFormError(apiErrorMessage(error, t('visits.loyaltyError')))
          setSavedWithLoyaltyError(true)
          return
        }
      }
      
      onSuccess(savedVisit.current)
    } catch (error) {
      const { fields, general } = apiFormErrors(error, VISIT_FIELDS, t('visits.saveError'))
      setFieldErrors(fields)
      setFormError(general)
      if (apiErrorCode(error) === 'visit_price_settlement_required') setPriceCorrectionNeeded(true)
    } finally {
      submitting.current = false
      setLoading(false)
    }
  }

  // a catalogue service already names the visit, so a custom name is the rare case;
  // a free visit (or a service we can't see) keeps the name up front
  const catalogName = services.find(s => s.id === formData.service_id)?.name
  const customNameIsRare = !itemsMode && Boolean(catalogName)
  const customNameDiffers = customNameIsRare && Boolean(formData.service_name) && formData.service_name !== catalogName
  const hasMore = customNameIsRare || Boolean(currentClientId)
  // something in there is applied or broken - keep it in sight, don't let it fold away
  const morePinned = Boolean(giftCertificate || giftError || pointsToUse > 0 || cashbackToUse > 0 || promoCode ||
    (customNameIsRare && fieldErrors.service_name))
  const showMore = hasMore && (moreOpen || morePinned)

  useEffect(() => {
    // an edited visit with its own name opens the section by itself
    if (customNameDiffers) setMoreOpen(true)
  }, [customNameDiffers])

  // the reason appears above the buttons and pushes them down, so bring them back into view
  useEffect(() => {
    if (formError && !invalidField) footer.current?.scrollIntoView?.({ block: 'nearest' })
  }, [formError, invalidField])

  const invalid = (name: string) => {
    const ours = invalidField === name
    const server = fieldErrors[name]
    return {
      'aria-invalid': ours || server ? true : undefined,
      'aria-describedby': ours ? errorId : server ? fid(`${name}-error`) : undefined,
    }
  }
  // our own refusal is said right under the field it is about, so it's seen where the focus lands
  const fieldError = (name: string) => invalidField === name && formError
    ? <div role="alert" id={errorId}><FormError message={formError} /></div>
    : fieldErrors[name]
      ? <div id={fid(`${name}-error`)}><FormError message={fieldErrors[name]} /></div>
      : null
  const labelClass = 'mb-1 block text-sm font-medium'
  const sectionClass = 'space-y-3 border-t border-[var(--workspace-line)] pt-4'
  const subheadClass = 'text-sm font-medium text-[var(--workspace-ink)]'
  const hintClass = 'text-xs text-[var(--workspace-muted)]'

  const serviceNameField = (
    <div>
      <label htmlFor={fid('service_name')} className={labelClass}>{t('visits.serviceName')}</label>
      <input
        id={fid('service_name')}
        {...invalid('service_name')}
        type="text"
        value={formData.service_name || ''}
        onChange={(e) => setFormData((prev) => ({ ...prev, service_name: e.target.value }))}
        className="ui-input"
      />
      {fieldError('service_name')}
    </div>
  )

  if (savedWithLoyaltyError || savedWithGiftError) {
    return (
      <div className="space-y-4">
        <p>{savedWithGiftError ? t('gift.savedGiftWarning') : t('visits.savedLoyaltyWarning')}</p>
        <div role="alert"><FormError message={formError} /></div>
        <div className="flex gap-2">
          {savedWithGiftError && (
            <Button onClick={() => void retryGift()} disabled={retryingGift}>
              {t('gift.useGift')}
            </Button>
          )}
          <Button variant="secondary" onClick={() => onSuccess(savedVisit.current)}>
            {t('common.close')}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {draft && (
        <div role="status" className="rounded-lg bg-[var(--tint-blue)] p-3 text-sm text-[var(--tint-blue-ink)]">
          <p>{t('visits.draftFound').replace('{time}', new Date(draft.savedAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }))}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button onClick={restoreDraft}>{t('visits.draftRestore')}</Button>
            <Button variant="secondary" onClick={discardDraft}>{t('visits.draftDiscard')}</Button>
          </div>
        </div>
      )}
      <div>
        {/* the label stays a direct child here: helpers and people look for the field next to it */}
        <label htmlFor={fid('client_id')} className={labelClass}>{t('visits.client')} *</label>
        <div className="space-y-2">
          <ClientCombobox
            id={fid('client_id')}
            clients={clients}
            // a booked visit keeps its client: the questionnaire, payments and letters are theirs
            value={visitId ? clients.find((client) => client.id === formData.client_id)?.full_name ?? '' : clientText}
            onChange={typeClient}
            onPick={pickClient}
            onNew={(name) => { setNewClientName(name); setClientText(name) }}
            // the matches come from the loaded list: no typing into an empty one
            disabled={!!visitId || clientsLoading}
            inputProps={invalid('client_id')}
          />
          {newClientName && (
            <div className="space-y-2 rounded-[var(--radius-control)] border border-[var(--workspace-line)] bg-[var(--workspace-bg)] p-3">
              <p className="text-sm">{t('visits.newClientNote').replace('{name}', newClientName)}</p>
              <label htmlFor={fid('new_client_phone')} className="block text-xs font-medium text-[var(--workspace-muted)]">
                {t('visits.newClientPhone')}
              </label>
              <input
                id={fid('new_client_phone')}
                type="tel"
                autoComplete="off"
                value={newClientPhone}
                onChange={(e) => setNewClientPhone(e.target.value)}
                className="ui-input"
              />
            </div>
          )}
          {selectedClient && (
            <div className="rounded-[var(--radius-control)] border border-[var(--workspace-line)] bg-[var(--workspace-bg)] p-3">
              <p className="font-medium">{selectedClient.full_name}</p>
              {selectedClient.contact_phone && (
                <p className="text-sm text-[var(--workspace-muted)]">📞 {selectedClient.contact_phone}</p>
              )}
              {selectedClient.contact_email && (
                <p className="text-sm text-[var(--workspace-muted)]">✉️ {selectedClient.contact_email}</p>
              )}

              {selectedClient.basic_medical_info && (
                <div className="mt-2 border-t border-[var(--workspace-line)] pt-2">
                  <p className="mb-1 text-xs font-medium text-[var(--workspace-ink)]">
                    {t('visits.basicMedicalInfo')}
                  </p>
                  {selectedClient.basic_medical_info.allergies && (
                    <p className={hintClass}>
                      <span className="font-medium">{t('clientForm.allergies')}:</span> {selectedClient.basic_medical_info.allergies}
                    </p>
                  )}
                  {selectedClient.basic_medical_info.chronic_diseases && (
                    <p className={hintClass}>
                      <span className="font-medium">{t('clientForm.chronicDiseases')}:</span> {selectedClient.basic_medical_info.chronic_diseases}
                    </p>
                  )}
                  {selectedClient.basic_medical_info.pregnancy && (
                    <p className="text-xs font-medium text-[var(--tint-amber-ink)]">⚠️ {t('clientForm.pregnancy')}</p>
                  )}
                </div>
              )}
            </div>
          )}
          {fieldError('client_id')}
          {clientAttendance && (clientAttendance.online_booking_blocked || clientAttendance.no_show_count > 0) && (
            <div role="status" className="mt-2 rounded-lg border border-[var(--notice-line)] bg-[var(--notice-bg)] p-3 text-sm text-[var(--notice-ink)]">
              {clientAttendance.no_show_count > 0 && (
                <p>{t('visitForm.noShowWarning').replace('{count}', String(clientAttendance.no_show_count))}</p>
              )}
              {clientAttendance.online_booking_blocked && <p>{t('visitForm.onlineBlockedWarning')}</p>}
            </div>
          )}
        </div>
      </div>

      {itemsMode ? (
        <div className="space-y-3 rounded-[var(--radius-control)] border border-[var(--workspace-line)] p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium">{t('visits.service')} *</p>
            <Button variant="secondary" onClick={addItem} className="!min-h-0 !py-1.5 text-sm">
              + {t('visits.addService')}
            </Button>
          </div>
          <p className={hintClass}>{t('visits.chainHint')}</p>

          {items.map((item, index) => (
            <div
              key={index}
              data-visit-item={index}
              className="space-y-2 rounded-[var(--radius-control)] border border-[var(--workspace-line)] p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--workspace-muted)]">
                  {index + 1}
                </span>
                <div className="flex items-center gap-1">
                  <Button
                    variant="secondary"
                    aria-label={`${t('visits.moveServiceUp')} ${index + 1}`}
                    title={t('visits.moveServiceUp')}
                    disabled={index === 0}
                    onClick={() => moveItem(index, -1)}
                    className="!min-h-0 !px-2 !py-0.5 text-sm"
                  >
                    ↑
                  </Button>
                  <Button
                    variant="secondary"
                    aria-label={`${t('visits.moveServiceDown')} ${index + 1}`}
                    title={t('visits.moveServiceDown')}
                    disabled={index === items.length - 1}
                    onClick={() => moveItem(index, 1)}
                    className="!min-h-0 !px-2 !py-0.5 text-sm"
                  >
                    ↓
                  </Button>
                  <Button
                    variant="danger"
                    aria-label={`${t('visits.removeService')} ${index + 1}`}
                    title={t('visits.removeService')}
                    disabled={items.length <= 1}
                    onClick={() => removeItem(index)}
                    className="!min-h-0 !px-2 !py-0.5 text-sm"
                  >
                    ×
                  </Button>
                </div>
              </div>

              <select
                aria-label={`${t('visits.service')} ${index + 1}`}
                value={item.service_id ?? ''}
                onChange={(e) => void handleItemServiceChange(index, e.target.value)}
                className="ui-input"
              >
                <option value="">{t('visits.selectService')}</option>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name} ({service.duration_minutes} {t('services.min')})
                  </option>
                ))}
              </select>

              {item.service_id && item.specialists.length > 0 && (
                <select
                  aria-label={`${t('visits.specialist')} ${index + 1}`}
                  value={item.specialist_id ?? ''}
                  onChange={(e) => {
                    const specialistId = parseInt(e.target.value)
                    setItems((previous) => previous.map((row, position) => position === index
                      ? { ...row, specialist_id: specialistId }
                      : row))
                  }}
                  className="ui-input"
                >
                  {item.specialists.map((spec) => (
                    <option key={spec.id} value={spec.id}>
                      {spec.full_name || `#${spec.id}`} {spec.email ? `(${spec.email})` : ''}
                    </option>
                  ))}
                </select>
              )}

              {index > 0 && (
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    aria-label={`${t('visits.sameTimeAsPrevious')} ${index + 1}`}
                    checked={Boolean(item.parallel)}
                    onChange={(e) => {
                      const parallel = e.target.checked
                      setItems((previous) => previous.map((row, position) => position === index
                        ? { ...row, parallel }
                        : row))
                    }}
                  />
                  {t('visits.sameTimeAsPrevious')}
                </label>
              )}

              {item.service_id && (
                <p className={hintClass}>
                  {item.duration_minutes ?? 0} {t('services.min')} ·{' '}
                  {item.price === null || item.price === undefined
                    ? t('booking.priceOnRequest')
                    : formatCurrency(item.price, currency)}
                </p>
              )}
            </div>
          ))}

          <div className="grid grid-cols-1 gap-1 border-t border-[var(--workspace-line)] pt-2 text-sm sm:grid-cols-3">
            <p>
              <span className="text-[var(--workspace-muted)]">{t('visits.chainTotal')}: </span>
              <span className="font-medium">{itemsHavePrice ? formatCurrency(itemsTotalPrice, currency) : t('booking.priceOnRequest')}</span>
            </p>
            <p>
              <span className="text-[var(--workspace-muted)]">{t('visits.chainDuration')}: </span>
              <span className="font-medium">{itemsTotalMinutes} {t('services.min')}</span>
            </p>
            {chainEnd && (
              <p>
                <span className="text-[var(--workspace-muted)]">{t('visits.chainEnd')}: </span>
                <span className="font-medium">{chainEnd.slice(11, 16)}</span>
              </p>
            )}
          </div>
        </div>
      ) : (
        <div>
          <label htmlFor={fid('service_id')} className={labelClass}>{t('visits.service')}</label>
          <select
            id={fid('service_id')}
            {...invalid('service_id')}
            value={formData.service_id || ''}
            onChange={(e) => handleServiceChange(e.target.value)}
            className="ui-input"
          >
            <option value="">{t('visits.selectService')}</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name} ({service.duration_minutes} {t('services.min')})
              </option>
            ))}
          </select>
          {fieldError('service_id')}
          {services.length > 0 && (
            <Button variant="quiet" onClick={addItem} className="mt-1 !min-h-0 !px-0 !py-1 text-sm">
              + {t('visits.addService')}
            </Button>
          )}
        </div>
      )}

      {!itemsMode && formData.service_id && availableSpecialists.length > 0 && (
        <div>
          <label htmlFor={fid('specialist_id')} className={labelClass}>{t('visits.specialist')} *</label>
          <select
            id={fid('specialist_id')}
            {...invalid('specialist_id')}
            value={formData.specialist_id}
            onChange={(e) => setFormData((prev) => ({ ...prev, specialist_id: parseInt(e.target.value) }))}
            required
            className="ui-input"
          >
            {availableSpecialists.map((spec) => (
              <option key={spec.id} value={spec.id}>
                {spec.full_name} {spec.email ? `(${spec.email})` : ''}
              </option>
            ))}
          </select>
          {fieldError('specialist_id')}
        </div>
      )}

      {!itemsMode && !customNameIsRare && serviceNameField}

      {timeZone !== browserZone && (
        <p className="-mb-2 text-xs text-[var(--workspace-muted)]">{t('visits.timesInZone').replace('{zone}', timeZone)}</p>
      )}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={fid('date_start')} className={labelClass}>{t('visits.startDateTime')} *</label>
          <input
            id={fid('date_start')}
            {...invalid('date_start')}
            type="datetime-local"
            style={{ minWidth: 0, maxWidth: '100%' }}
            value={formData.date_start}
            onChange={(e) => handleDateStartChange(e.target.value)}
            required
            className="ui-input"
          />
          {fieldError('date_start')}
        </div>
        {!itemsMode ? (
          <div>
            <label htmlFor={fid('date_end')} className={labelClass}>{t('visits.endDateTime')}</label>
            <input
              id={fid('date_end')}
              {...invalid('date_end')}
              type="datetime-local"
              style={{ minWidth: 0, maxWidth: '100%' }}
              value={formData.date_end || ''}
              onChange={(e) => { endInstant.current = null; setFormData((prev) => ({ ...prev, date_end: e.target.value })) }}
              className="ui-input"
            />
            {fieldError('date_end')}
          </div>
        ) : (
          <div className={`flex items-end pb-2 text-sm text-[var(--workspace-muted)]`}>
            {chainEnd
              ? `${t('visits.chainEnd')} ${chainEnd.slice(11, 16)}`
              : t('visits.chainHint')}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {!itemsMode && (
          <div>
            <label htmlFor={fid('price')} className={labelClass}>{t('visits.price')}</label>
            <input
              id={fid('price')}
              {...invalid('price')}
              type="number"
              min="0"
              step="0.01"
              value={formData.price ?? ''}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, price: e.target.value ? parseFloat(e.target.value) : undefined }))
              }
              className="ui-input"
            />
            {fieldError('price')}
          </div>
        )}
        <div>
          <label htmlFor={fid('status')} className={labelClass}>{t('visits.status')}</label>
          <select
            id={fid('status')}
            {...invalid('status')}
            value={formData.status}
            onChange={(e) => {
              const newStatus = e.target.value
              setFormData((prev) => ({
                ...prev,
                status: newStatus,
                payment_method: newStatus === 'completed' ? prev.payment_method : undefined
              }))
            }}
            className="ui-input"
          >
            <option value="planned">{t('visits.planned')}</option>
            <option value="in_progress">{t('visits.inProgress')}</option>
            <option value="completed">{t('visits.completed')}</option>
            <option value="cancelled">{t('visits.cancelled')}</option>
            {/* a no-show is marked on a visit that exists, never on a new booking */}
            {visitId && <option value="no_show">{t('visits.noShow')}</option>}
          </select>
          {fieldError('status')}
        </div>
      </div>

      {formData.status === 'completed' && (
        <div>
          <label htmlFor={fid('payment_method')} className={labelClass}>
            {t('finance.payment_method')} {amountDue ? `(${t('common.required_field')})` : ''}
          </label>
          <select
            id={fid('payment_method')}
            {...invalid('payment_method')}
            value={formData.payment_method || ''}
            onChange={(e) => setFormData((prev) => ({ ...prev, payment_method: e.target.value || undefined }))}
            required={!!amountDue}
            className="ui-input"
          >
            <option value="">{t('visits.selectPaymentMethod')}</option>
            <option value="card">{t('finance.payment_card')}</option>
            <option value="cash">{t('finance.payment_cash')}</option>
            <option value="transfer">{t('finance.payment_transfer')}</option>
            <option value="other">{t('visits.paymentOther')}</option>
          </select>
          {fieldError('payment_method')}
        </div>
      )}

      {visitId && formData.status === 'completed' && <VisitTipField visitId={visitId} />}
      {visitId && (
        <VisitPriceCorrection
          visitId={visitId}
          needed={priceCorrectionNeeded}
          proposedTotal={itemsMode ? undefined : formData.price}
          serviceName={(id) => services.find((service) => service.id === id)?.name}
          onCorrected={(quote) => {
            setPriceCorrectionNeeded(false)
            setFormError('')
            setFieldErrors({})
            // the form now holds the corrected price, so saving the other changes doesn't ask again
            if (!itemsMode && quote.total != null) setFormData((prev) => ({ ...prev, price: Number(quote.total) }))
          }}
        />
      )}
      {visitId && <VisitSettlement visitId={visitId} completed={formData.status === 'completed'} />}

      <div>
        <label htmlFor={fid('note')} className={labelClass}>{t('visits.notes')}</label>
        <textarea
          id={fid('note')}
          {...invalid('note')}
          value={formData.note || ''}
          onChange={(e) => setFormData((prev) => ({ ...prev, note: e.target.value }))}
          rows={3}
          className="ui-input"
        />
        {fieldError('note')}
      </div>

      {hasMore && (
        <div className="border-t border-[var(--workspace-line)] pt-3">
          <button
            type="button"
            aria-expanded={showMore}
            aria-controls={fid('more')}
            onClick={() => setMoreOpen(!showMore)}
            className="flex w-full items-center justify-between gap-3 rounded-[var(--radius-control)] py-1 text-left"
          >
            <span>
              <span className="block text-sm font-medium text-[var(--workspace-accent)]">{t('visits.moreOptions')}</span>
              <span className={`block ${hintClass}`}>{t('visits.moreOptionsHint')}</span>
            </span>
            <LuChevronDown aria-hidden="true" className={`h-5 w-5 shrink-0 text-[var(--workspace-muted)] transition-transform ${showMore ? 'rotate-180' : ''}`} />
          </button>
        </div>
      )}

      {showMore && (
        <div id={fid('more')} className="space-y-4">
          {customNameIsRare && serviceNameField}

          {currentClientId && (
            <div className={sectionClass}>
              <h3 className={subheadClass}>{t('gift.useGift')}</h3>
              {!giftCertificate ? (
                <>
                  <p className={hintClass}>{t('gift.codeHint')}</p>
                  <div className="flex flex-wrap gap-2">
                    <input
                      id={fid('gift')}
                      {...invalid('gift')}
                      value={giftLookupCode}
                      onChange={(event) => setGiftLookupCode(event.target.value)}
                      aria-label={t('gift.code')}
                      placeholder={t('gift.code')}
                      className="ui-input min-w-0 flex-1"
                    />
                    <Button
                      variant="secondary"
                      onClick={() => void lookupGift()}
                      disabled={lookingUpGift || !giftLookupCode.trim()}
                    >
                      {t('gift.lookup')}
                    </Button>
                  </div>
                  {fieldError('gift')}
                  {giftError && <div role="alert" className="mt-2"><FormError message={giftError} /></div>}
                </>
              ) : (
                <div id={fid('gift')} tabIndex={-1} className="rounded-lg border border-[color-mix(in_srgb,var(--tint-green-ink)_30%,transparent)] bg-[var(--tint-green)] p-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="text-sm">
                      <p className="font-medium text-[var(--tint-green-ink)]">
                        {giftCertificate.kind === 'money' ? t('gift.kindMoney') : t('gift.kindPackage')} ·{' '}
                        •••• {giftCertificate.code_last4}
                      </p>
                      <p className="mt-1 text-[var(--tint-green-ink)]">
                        {giftCertificate.kind === 'money'
                          ? `${t('gift.balance')}: ${formatCurrency(giftCertificate.money_balance, currency)}`
                          : `${t('gift.visitsLeft')}: ${giftCertificate.visits_remaining} / ${giftCertificate.visits_total}`}
                      </p>
                      <p className="mt-1 text-xs text-[var(--tint-green-ink)]">
                        {t('gift.forService')}:{' '}
                        {giftScopeIds.length === 0
                          ? t('gift.anyService')
                          : giftScopeIds
                              .map((id) => services.find((service) => service.id === id)?.name ?? `#${id}`)
                              .join(', ')}
                      </p>
                      <p className="mt-1 text-xs text-[var(--tint-green-ink)]">
                        {t('gift.validUntil')}: {new Date(giftCertificate.expires_at).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={resetGift}
                      className="rounded-md border border-[color-mix(in_srgb,var(--tint-green-ink)_30%,transparent)] px-3 py-1 text-xs font-medium text-[var(--tint-green-ink)] hover:bg-[var(--tint-green)]"
                    >
                      {t('gift.remove')}
                    </button>
                  </div>
                  {giftCertificate.kind === 'money' && (
                    <label className="mt-3 block text-sm">
                      <span className="mb-1 block font-medium text-[var(--tint-green-ink)]">
                        {t('gift.amountToUse')}
                      </span>
                      <input
                        id={fid('gift_amount')}
                        {...invalid('gift_amount')}
                        type="number"
                        min="0.01"
                        step="0.01"
                        max={giftMoneyMax}
                        value={giftAmount}
                        onChange={(event) => setGiftAmount(event.target.value)}
                        placeholder={giftMoneyMax.toFixed(2)}
                        className="ui-input"
                      />
                      <span className="mt-1 block text-xs text-[var(--tint-green-ink)]">
                        {t('gift.amountHint')}
                      </span>
                    </label>
                  )}
                  <p className="mt-2 text-sm font-medium text-[var(--tint-green-ink)]">
                    {t('gift.amountDue')}: {formatCurrency(amountDue ?? 0, currency)}
                  </p>
                  {fieldError('gift_amount')}
                  {giftScopeMismatch && (
                    <div role="alert" className="mt-2"><FormError message={t('gift.scopeMismatch')} /></div>
                  )}
                  {giftError && <div role="alert" className="mt-2"><FormError message={giftError} /></div>}
                </div>
              )}
            </div>
          )}

          {currentClientId && clientBalance && (
            <div className={sectionClass}>
              <div>
                <h3 className={subheadClass}>{t('loyalty.use_points')}</h3>
                {giftCertificate && (
                  <p className="mt-1 text-xs text-[var(--tint-amber-ink)]">{t('gift.loyaltyDisabled')}</p>
                )}
                {clientBalance.points > 0 && (
                  <p className={`mt-1 ${hintClass}`}>
                    {t('loyalty.client_balance')}: {clientBalance.points.toFixed(0)} {t('loyalty.points')}
                    {clientBalance.cashback != null && clientBalance.cashback > 0 && `, ${clientBalance.cashback.toFixed(2)} ${clientBalance.cashback_currency ?? ''} ${t('loyalty.cashback')}`}
                  </p>
                )}
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={fid('points')} className={labelClass}>{t('loyalty.points_to_use')}</label>
                  <input
                    id={fid('points')}
                    type="number"
                    step="0.01"
                    min="0"
                    max={clientBalance.points || 0}
                    value={pointsToUse || ''}
                    onChange={(e) => setPointsToUse(e.target.value ? parseFloat(e.target.value) : 0)}
                    disabled={Boolean(giftCertificate)}
                    className="ui-input"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label htmlFor={fid('cashback')} className={labelClass}>{t('loyalty.cashback_to_use')}</label>
                  <input
                    id={fid('cashback')}
                    type="number"
                    step="0.01"
                    min="0"
                    max={clientBalance.cashback || 0}
                    value={cashbackToUse || ''}
                    onChange={(e) => setCashbackToUse(e.target.value ? parseFloat(e.target.value) : 0)}
                    disabled={Boolean(giftCertificate)}
                    className="ui-input"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>
          )}
          {currentClientId && loyaltyOn && !giftCertificate && (
            <div className={sectionClass}>
              <label htmlFor={fid('promo')} className={labelClass}>{t('visits.promoCode')}</label>
              <input id={fid('promo')} value={promoCode} maxLength={32} autoComplete="off" className="ui-input max-w-60"
                onChange={(e) => setPromoCode(e.target.value.replace(/\s/g, ''))} />
              <p className={`mt-1 ${hintClass}`}>{t('visits.promoCodeHint')}</p>
            </div>
          )}
        </div>
      )}

      {!visitId && seriesOn && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor={fid('repeat')} className={labelClass}>{t('visits.repeat')}</label>
            <select id={fid('repeat')} value={repeat} className="ui-input"
              disabled={Boolean(giftCertificate) || pointsToUse > 0 || cashbackToUse > 0 || Boolean(promoCode)}
              onChange={(e) => setRepeat(e.target.value as typeof repeat)}>
              <option value="">{t('visits.repeatNone')}</option>
              <option value="week">{t('visits.repeatWeekly')}</option>
              <option value="week2">{t('visits.repeatTwoWeeks')}</option>
              <option value="day">{t('visits.repeatDaily')}</option>
            </select>
          </div>
          {repeat && (
            <div>
              <label htmlFor={fid('repeat-count')} className={labelClass}>{t('visits.repeatCount')}</label>
              <input id={fid('repeat-count')} type="number" min={2} max={52} value={repeatCount} className="ui-input"
                onChange={(e) => setRepeatCount(e.target.value)} />
            </div>
          )}
        </div>
      )}

      {visitId && seriesId != null && seriesOn && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[var(--workspace-line)] p-3 text-sm">
          <span>{t('visits.inSeries')}</span>
          <Button variant="secondary" disabled={seriesCancelling} onClick={async () => {
            setSeriesCancelling(true)
            try {
              await api.post(`/visits/series/${seriesId}/cancel`, { from_visit_id: visitId })
              onSuccess(savedVisit.current ?? undefined)
            } catch (error) {
              setFormError(apiErrorMessage(error, t('visits.saveError')))
            } finally {
              setSeriesCancelling(false)
            }
          }}>
            {t('visits.cancelFollowing')}
          </Button>
        </div>
      )}

      {seriesNote && (
        <div role="status" className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-[var(--tint-amber)] p-3 text-sm text-[var(--tint-amber-ink)]">
          <span>{seriesNote}</span>
          <Button onClick={() => onSuccess(savedVisit.current ?? undefined)}>{t('common.close')}</Button>
        </div>
      )}

      {visitId && <QuestionnaireAnswers visitId={visitId} serviceId={formData.service_id} />}
      {visitId && <VisitWork visitId={visitId} />}

      {visitId && <VisitHistory visitId={visitId} />}

      {/* why it can't be saved sits by the button: the form is long and its top is off screen by then */}
      {clientsFailed && <QueryError retry={loadClients} />}
      {servicesFailed && <QueryError retry={loadServices} />}
      {formError && !invalidField && <div role="alert"><FormError message={formError} /></div>}

      <div ref={footer} className="flex justify-end gap-3 border-t border-[var(--workspace-line)] pt-4">
        <Button variant="secondary" onClick={() => { clearVisitDraft(); onCancel() }}>
          {t('common.cancel')}
        </Button>
        {viewOnly ? <p className="self-center text-sm text-[var(--workspace-muted)]">{t('visits.viewOnly')}</p> : <Button
          type="submit"
          disabled={loading || clientsLoading || clientsFailed || servicesLoading || servicesFailed || serviceDetailsLoading || Boolean(seriesNote)}
        >
          {loading ? (
            <>
              <LoadingSpinner size="sm" />
              <span>{t('common.loading')}</span>
            </>
          ) : (
            visitId ? t('visits.updateVisit') : t('visits.createVisit')
          )}
        </Button>}
      </div>
    </form>
  )
}
