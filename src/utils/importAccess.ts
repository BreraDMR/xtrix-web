// Who may bring data over from another system (/app/import): the salon's managers and a solo specialist.
export const canImportData = (user?: { role?: string; employer_id?: number | null } | null) =>
  user?.role === 'admin' || user?.role === 'business_owner' || (user?.role === 'specialist' && !user.employer_id)
