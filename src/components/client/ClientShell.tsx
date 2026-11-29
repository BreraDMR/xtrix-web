import type { ReactNode } from 'react'

import PublicShell from '../booking/PublicShell'

export default function ClientShell({
  title,
  actions,
  children,
}: {
  title: string
  actions?: ReactNode
  children: ReactNode
}) {
  return <PublicShell title={title} actions={actions}>{children}</PublicShell>
}
