import { useAuthStore } from '../store/authStore'
import { useMyPermissions } from './useMyPermissions'
import { useWorkspaceAccessContext } from './useWorkspaceAccess'

// May the signed-in person change a client's card (W72): the workspace is not read-only, and a staff
// member's role (or the old checkboxes, as sections) has clients at "edit". Rights that could not be
// read change nothing — the api still answers 403.
export function useClientEditing(): boolean {
  const access = useWorkspaceAccessContext()
  const user = useAuthStore((state) => state.user)
  const isStaff = user?.role === 'employee' || (user?.role === 'specialist' && !!user?.employer_id)
  const mine = useMyPermissions(user?.id, isStaff).data
  const crmFull = access == null || access.crm_mode === 'full'
  return crmFull && (!isStaff || !mine || mine.sections.clients === 'edit')
}
