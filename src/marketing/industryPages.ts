// Pages of the public site for single fields (XT-1221): Czech only for now, en and ru if these work - so the
// words live here, not in t(). Only what the product has and has switched on; nothing about deposits paid online,
// SMS or the phone app until they are live. Read by a native speaker before the site opens (XT-1026).
export type IndustryPage = {
  key: string
  // the card of the home page's industries block that links here (src/components/marketing/Industries.tsx)
  field: string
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

// headings shared by every page of a field
export const INDUSTRY_COPY = {
  pains: 'S čím vám Xtrix pomůže',
  screens: 'Jak to vypadá v Xtrixu',
  online: 'Online rezervace',
  faq: 'Časté otázky',
  pricing: 'Podívat se na ceník',
  home: 'Všechny obory',
}

export const INDUSTRY_PAGES: IndustryPage[] = [
  {
    key: 'salon',
    field: 'beauty',
    path: '/rezervacni-system-pro-salony',
    title: 'Rezervační systém pro salony krásy — Xtrix',
    description: 'Online rezervace 24/7, kalendář celého týmu, karta klientky a mzdy na jednom místě. Rezervační systém pro kadeřnictví, kosmetiku a nehtová studia.',
    eyebrow: 'Kadeřnictví · Kosmetika · Nehtová studia · Řasy a obočí',
    h1: 'Rezervační systém pro salony krásy',
    lead: 'Klientky se objednají samy přes odkaz na Instagramu nebo na webu a vy vidíte den celého týmu v jednom kalendáři. Bez telefonování uprostřed barvení a bez přepisování ze sešitu.',
    day: {
      label: 'Pátek v salonu',
      rows: [
        { time: '9:00', service: 'Střih a foukaná', person: 'Anna' },
        { time: '10:30', service: 'Gelové nehty', person: 'Elena' },
        { time: '12:00', service: 'Barvení a střih', person: 'Anna', online: true },
        { time: '14:30', service: 'Obočí a řasy', person: 'Marie', online: true },
        { time: '16:00', service: 'Pedikúra', person: 'Elena' },
      ],
    },
    pains: [
      {
        title: 'Telefon zvoní uprostřed práce',
        text: 'Rezervační odkaz dáte na Instagram, do profilu na Googlu nebo na web. Klientka si vybere službu, specialistku nebo kohokoli volného a čas, který je opravdu volný. Rezervace se hned objeví v kalendáři.',
      },
      {
        title: 'Dvě klientky na jeden čas',
        text: 'Volné časy Xtrix počítá z pracovní doby, přestávek, výjimek a rezervy mezi službami. Stejný výpočet platí pro kalendář v salonu, online rezervaci i asistentku, takže se termíny nepřekrývají.',
      },
      {
        title: 'Více služeb za jednu návštěvu',
        text: 'Barvení, střih a foukaná v jedné návštěvě, i když se klientka objednává online. Každou službu může dělat jiná specialistka.',
      },
      {
        title: 'Uvolněný termín zůstane prázdný',
        text: 'Klientky, které chtěly dřívější termín, čekají v pořadníku. Když se místo uvolní, nabídnete ho jim a potvrdit ho může jen jedna.',
      },
      {
        title: 'Kdo kolik odpracoval',
        text: 'Mzda pevnou částkou nebo procentem ze služeb, příplatky, srážky a výplaty. Každá specialistka vidí svou mzdu, majitelka celý salon.',
      },
      {
        title: 'Klientky se nevracejí',
        text: 'Karta klientky s historií návštěv, poznámkami a štítky. Věrnostní body nebo cashback, dárkové poukazy a balíčky návštěv. Novinky pošlete e-mailem jen těm, kdo souhlasili.',
      },
    ],
    screens: [
      { title: 'Kalendář týmu', text: 'Den nebo týden pro každou specialistku. Návštěvu přesunete nebo zapíšete pár kliknutími.' },
      { title: 'Karta klientky', text: 'Všechny návštěvy, poznámky, štítky a útrata na jednom místě, i u klientek převzatých z tabulky.' },
      { title: 'Asistentka Saška', text: '„Zapiš Marii na barvení zítra v 10.“ Hlasem nebo textem; Saška ukáže plán a návštěvu zapíše, až ho potvrdíte.' },
    ],
    faq: [
      {
        q: 'Musí si klientka zakládat účet, aby se objednala?',
        a: 'Ne. Vybere službu a čas, vyplní jméno a kontakt a rezervaci odešle. Účet klienta je dobrovolný: kdo si ho založí, vidí všechny své rezervace na jednom místě.',
      },
      {
        q: 'Může klientka rezervaci zrušit nebo přesunout sama?',
        a: 'Ano, odkazem z e-mailu, který jí po rezervaci přijde. Změnu hned uvidíte v kalendáři.',
      },
      {
        q: 'Pracuji sama. Hodí se mi Xtrix?',
        a: 'Ano. Při registraci zvolte samostatnou specialistku: vlastní klientky, služby a rezervační stránka bez nastavování týmu.',
      },
      {
        q: 'Jak přenesu klientky ze sešitu nebo z jiného systému?',
        a: 'Nahrajte tabulku v Excelu nebo CSV. Import ukáže náhled, sloupce přiřadíte sami a nic se neuloží, dokud to nepotvrdíte.',
      },
      {
        q: 'Funguje to v mobilu?',
        a: 'Ano. Xtrix běží v prohlížeči na telefonu, tabletu i počítači, nic se neinstaluje.',
      },
      {
        q: 'Kolik to stojí?',
        a: 'Prvních 7 dní máte CRM i asistentku zdarma a bez karty. Potom platíte měsíční tarif podle počtu návštěv; CRM a asistentka se platí zvlášť.',
      },
    ],
  },
]

// the language of every page of a field, and the page at an address (main.tsx loads its words before drawing)
export const INDUSTRY_LOCALE = 'cs' as const
export function industryAt(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return INDUSTRY_PAGES.find(industry => industry.path === path)
}
