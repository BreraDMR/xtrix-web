import { LuLogOut } from 'react-icons/lu'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'

import { signOut } from '../../api/client'
import { useTranslation } from '../../hooks/useTranslation'
import { useSyncUiLanguage } from '../../hooks/useUiLanguage'
import PlatformStats from '../../pages/PlatformStats'
import { useAuthStore } from '../../store/authStore'

// The owners of the service see the project statistics and nothing of the salon workspace.
export default function PlatformShell() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  useSyncUiLanguage()
  const user = useAuthStore((state) => state.user)
  if (pathname !== '/app/platform') return <Navigate to="/app/platform" replace />
  return <div className="min-h-screen bg-[var(--workspace-bg)] text-[var(--workspace-ink)]">
    <header className="flex h-[60px] items-center gap-3 border-b border-[var(--workspace-hairline)] bg-[var(--workspace-panel)] px-4 lg:px-8">
      <span className="crm-logo h-8 w-8 text-[17px]">X</span>
      <span className="font-display text-[19px] font-semibold tracking-[-0.03em]">Xtrix</span>
      <span className="ml-auto truncate text-[13px] font-medium">{user?.full_name}</span>
      <button type="button" onClick={() => { signOut(); navigate('/login', { replace: true }) }}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] text-[var(--workspace-muted)] hover:bg-[var(--workspace-hover)] hover:text-[var(--workspace-ink)]">
        <LuLogOut aria-hidden="true" className="h-4 w-4" />{t('nav.logout')}
      </button>
    </header>
    <main className="mx-auto w-full max-w-[1540px] p-4 pt-6 sm:p-6 lg:p-8"><PlatformStats /></main>
  </div>
}
