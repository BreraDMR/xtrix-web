import { useTranslation } from '../../hooks/useTranslation'
import LoadingSpinner from '../LoadingSpinner'
import type { PublicServiceOut, PublicStaffOut } from '../../api/types'

type ChainStaffStepProps = {
  services: PublicServiceOut[]
  // masters of each service, in the order of services
  staff: PublicStaffOut[][]
  value: (number | null)[]
  // per service: runs at the same time as the one before it ("four hands")
  parallel: boolean[]
  isLoading: boolean
  isError: boolean
  onRetry: () => unknown
  onChange: (value: (number | null)[]) => void
  onParallelChange: (parallel: boolean[]) => void
  onContinue: () => void
  onBack: () => void
}

/** A chain: every service gets its own master, or "any" who does that service. */
export default function ChainStaffStep({
  services,
  staff,
  value,
  parallel,
  isLoading,
  isError,
  onRetry,
  onChange,
  onParallelChange,
  onContinue,
  onBack,
}: ChainStaffStepProps) {
  const { t } = useTranslation()
  const missing = services.some((_service, index) => (staff[index] ?? []).length === 0)

  return (
    <div>
      <h2 className="text-lg font-semibold">{t('booking.chooseMasterEach')}</h2>

      {isLoading ? (
        <div className="flex justify-center py-10">
          <LoadingSpinner />
        </div>
      ) : isError ? (
        <div role="alert" className="mt-4 rounded-2xl border border-transparent bg-[var(--tint-red)] p-4 text-sm text-[var(--tint-red-ink)]">
          <p>{t('common.loadError')}</p>
          <button type="button" onClick={() => void onRetry()} className="mt-2 ui-button ui-button-danger">
            {t('common.retry')}
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {services.map((service, index) => {
            const people = staff[index] ?? []
            const id = `booking-chain-master-${index}`
            return (
              <div key={`${service.id}-${index}`} className="rounded-xl border border-[var(--workspace-line)] p-4">
                <label htmlFor={id} className="font-medium">{service.name}</label>
                {people.length === 0 ? (
                  <p className="mt-2 text-sm text-[var(--workspace-muted)]">{t('booking.noStaff')}</p>
                ) : (
                  <select
                    id={id}
                    className="ui-input mt-2 w-full"
                    value={value[index] ?? ''}
                    onChange={(event) => {
                      const next = services.map((_s, i) => value[i] ?? null)
                      next[index] = event.target.value ? Number(event.target.value) : null
                      onChange(next)
                    }}
                  >
                    <option value="">{t('booking.anyMaster')}</option>
                    {people.map((person) => (
                      <option key={person.id} value={person.id}>{person.full_name}</option>
                    ))}
                  </select>
                )}
                {index > 0 && (
                  <label className="mt-2 flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      aria-label={`${t('visits.sameTimeAsPrevious')}: ${service.name}`}
                      checked={Boolean(parallel[index])}
                      onChange={(event) => {
                        const next = services.map((_s, i) => Boolean(parallel[i]))
                        next[index] = event.target.checked
                        onParallelChange(next)
                      }}
                    />
                    {t('visits.sameTimeAsPrevious')}
                  </label>
                )}
              </div>
            )
          })}
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" onClick={onBack} className="ui-button ui-button-secondary">
          {t('booking.back')}
        </button>
        <button
          type="button"
          onClick={onContinue}
          disabled={isLoading || isError || missing}
          className="ui-button ui-button-primary"
        >
          {t('booking.continue')}
        </button>
      </div>
    </div>
  )
}
