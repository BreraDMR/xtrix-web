import { createContext, useContext } from 'react'

// The booking page inside a salon's own site (W5, /embed/booking/:slug). Inside an iframe nothing
// leads into the visitor account, and pages that refuse frames (payment, Telegram) open in a new tab.
export const EmbedContext = createContext(false)

export const useEmbedded = () => useContext(EmbedContext)

export const outsideLink = (embedded: boolean) =>
  embedded ? { target: '_blank', rel: 'noopener noreferrer' } : {}
