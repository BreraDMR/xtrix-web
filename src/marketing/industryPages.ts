// Pages of the public site for single fields (XT-1221): Czech only for now, en and ru if these work.
export type IndustryPage = {
  key: string
  path: string
  title: string
  description: string
  eyebrow: string
  h1: string
  lead: string
  day: { label: string; rows: { time: string; service: string; person: string; online?: boolean }[] }
  pains: { title: string; text: string }[]
  screens: { title: string; text: string }[]
  faq: { q: string; a: string }[]
}

export const INDUSTRY_PAGES: IndustryPage[] = []
