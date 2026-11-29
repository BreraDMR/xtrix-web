import type { ReactNode } from 'react'
import LanguageSwitcher from '../LanguageSwitcher'

// Frame of every public client page (booking, manage, gift, questionnaire, waitlist, payment):
// the same header, background and width as the visitor cabinet.
export default function PublicShell({ title, narrow = false, actions, children }: { title: string; narrow?: boolean; actions?: ReactNode; children: ReactNode }) {
  const width = narrow ? 'max-w-2xl' : 'max-w-3xl'
  return (
    <div className="crm-workspace min-h-screen bg-[var(--workspace-bg)] text-[var(--workspace-ink)]">
      <header className="sticky top-0 z-20 border-b border-[var(--workspace-hairline)] bg-[color-mix(in_srgb,var(--workspace-bg)_80%,transparent)] backdrop-blur-xl">
        <div className={`mx-auto flex ${width} items-center justify-between gap-3 px-4 py-3 sm:px-6`}>
          <div className="flex min-w-0 items-center gap-2.5">
            <span aria-hidden="true" className="crm-logo h-8 w-8 shrink-0 text-[17px]">X</span>
            <span className="truncate text-[15px] font-semibold tracking-tight">{title}</span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <LanguageSwitcher />
            {actions}
          </div>
        </div>
      </header>
      <main className={`mx-auto ${width} px-4 pb-16 pt-8 sm:px-6 sm:pt-10`}>{children}</main>
    </div>
  )
}
