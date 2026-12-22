import type { TranslationKey } from '../i18n/translations'

// Help inside the CRM (W6): one short answer per section. The title is the section's own menu name,
// the text is a translation key, so every language has it and the search runs on what the user reads.
export interface HelpTopic {
  path: string
  title: TranslationKey
  body: TranslationKey
}

export const HELP_TOPICS: HelpTopic[] = [
  { path: '/app', title: 'nav.dashboard', body: 'help.dashboard' },
  { path: '/app/calendar', title: 'nav.calendar', body: 'help.calendar' },
  { path: '/app/clients', title: 'nav.clients', body: 'help.clients' },
  { path: '/app/visits', title: 'nav.visits', body: 'help.visits' },
  { path: '/app/inbox', title: 'nav.inbox', body: 'help.inbox' },
  { path: '/app/waitlist', title: 'nav.waitlist', body: 'help.waitlist' },
  { path: '/app/services', title: 'nav.services', body: 'help.services' },
  { path: '/app/schedules', title: 'nav.schedule', body: 'help.schedules' },
  { path: '/app/employees', title: 'nav.employees', body: 'help.employees' },
  { path: '/app/inventory', title: 'nav.inventory', body: 'help.inventory' },
  { path: '/app/loyalty', title: 'nav.loyalty', body: 'help.loyalty' },
  { path: '/app/finance', title: 'nav.finance', body: 'help.finance' },
  { path: '/app/analytics', title: 'nav.analytics', body: 'help.analytics' },
  { path: '/app/business', title: 'nav.business', body: 'help.business' },
  { path: '/app/subscription', title: 'nav.subscription', body: 'help.subscription' },
  { path: '/app/import', title: 'nav.import', body: 'help.import' },
  { path: '/app/my-salary', title: 'nav.my_salary', body: 'help.mySalary' },
  { path: '/app/settings', title: 'nav.settings', body: 'help.settings' },
]

// the section a CRM address belongs to: the longest topic path it starts with
export function topicFor(pathname: string): HelpTopic | undefined {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return HELP_TOPICS
    .filter(topic => clean === topic.path || (topic.path !== '/app' && clean.startsWith(`${topic.path}/`)))
    .sort((a, b) => b.path.length - a.path.length)[0]
}

// "sklad" finds "Sklad", "pokladna" finds "Pokladna": case and accents don't matter
export const normalizeForSearch = (text: string) =>
  text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase()
