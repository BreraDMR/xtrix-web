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
  // health-adjacent fields: the note that Xtrix is not a medical information system
  notMedical?: boolean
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
  {
    key: 'autoservis',
    field: 'auto',
    path: '/rezervacni-system-pro-autoservisy',
    title: 'Rezervační systém pro autoservisy a pneuservisy — Xtrix',
    description: 'Online objednávky na servis i přezutí, rozvrh mechaniků, kapacita zvedáků, SPZ v kartě zákazníka a díly ze skladu. Rezervační systém pro autoservisy.',
    eyebrow: 'Autoservisy · Pneuservisy · Rychloservisy · Detailing',
    h1: 'Rezervační systém pro autoservisy',
    lead: 'Zákazník si servis nebo přezutí objedná sám, i večer a o víkendu. Vy vidíte, který mechanik a který zvedák je volný, a telefon v dílně nezvoní každých deset minut.',
    day: {
      label: 'Úterý v dílně',
      rows: [
        { time: '7:30', service: 'Přezutí pneu', person: 'Tomáš', online: true },
        { time: '8:30', service: 'Výměna oleje a filtrů', person: 'Pavel' },
        { time: '10:00', service: 'Servisní prohlídka', person: 'Tomáš' },
        { time: '13:00', service: 'Diagnostika motoru', person: 'Pavel', online: true },
        { time: '15:00', service: 'Geometrie kol', person: 'Tomáš' },
      ],
    },
    pains: [
      {
        title: 'Sezóna přezouvání a telefon nestíhá',
        text: 'Na jaře a na podzim si zákazníci vyberou termín přezutí sami přes odkaz na webu nebo v profilu na Googlu. Vidí jen časy, které jsou opravdu volné, a objednávka se hned objeví v rozvrhu.',
      },
      {
        title: 'Víc aut než zvedáků',
        text: 'Zvedáky, boxy nebo myčku zadáte v Místnostech a vybavení i s počtem kusů. Xtrix nepustí víc současných zakázek, než kolik jich dílna zvládne, v rozvrhu ani v online objednávce.',
      },
      {
        title: 'Kdo přijede s jakým autem',
        text: 'Do karty zákazníka přidáte vlastní pole: SPZ, značku a model, najeté kilometry. Na stejná pole se může zeptat i online objednávka, takže předem víte, co přijede.',
      },
      {
        title: 'Díly a materiál',
        text: 'Sklad s evidencí dílů, oleje a materiálu. Co se při zakázce spotřebuje, odepíšete ze skladu přímo u návštěvy.',
      },
      {
        title: 'Zákazník nepřijede',
        text: 'Připomínku e-mailem před termínem zapnete v nastavení. Zákazník si termín sám přesune nebo zruší odkazem a uvolněný čas nabídnete zákazníkům z pořadníku.',
      },
      {
        title: 'Kdo co odvedl',
        text: 'Mzda mechanika pevnou částkou nebo procentem z prací, přehled tržeb a výdajů za měsíc. Každý mechanik vidí svou frontu i svou mzdu.',
      },
    ],
    screens: [
      { title: 'Rozvrh dílny', text: 'Den nebo týden po mechanicích. Zakázku přesunete na jiný čas nebo k jinému mechanikovi pár kliknutími.' },
      { title: 'Karta zákazníka', text: 'SPZ, model a historie všech návštěv a prací na jednom místě.' },
      { title: 'Asistentka Saška', text: '„Kdo má zítra dopoledne volno na přezutí?“ Hlasem nebo textem; zakázku zapíše, až plán potvrdíte.' },
    ],
    faq: [
      {
        q: 'Musí se zákazník registrovat, aby si objednal servis?',
        a: 'Ne. Vybere službu a čas, vyplní jméno a kontakt a objednávku odešle. Pokud si přidáte pole jako SPZ, formulář se na ně zeptá.',
      },
      {
        q: 'Jde objednat přezutí a servis najednou?',
        a: 'Ano. Jedna návštěva může mít více služeb a každou může dělat jiný mechanik.',
      },
      {
        q: 'Jak nastavím, kolik aut zvládneme současně?',
        a: 'V sekci Podnikání, v kartě Místnosti a vybavení, přidáte například dva zvedáky a přiřadíte je ke službám. Víc současných zakázek, než je zvedáků, systém nenabídne.',
      },
      {
        q: 'Můžu převzít zákazníky z Excelu?',
        a: 'Ano. Nahrajete tabulku v Excelu nebo CSV, import ukáže náhled a sloupce jako SPZ přiřadíte do vlastních polí.',
      },
      {
        q: 'Vystaví Xtrix fakturu nebo vede účetnictví?',
        a: 'Ne. Xtrix řeší objednávky, zákazníky, sklad a přehled tržeb. Faktury zákazníkům vystavujte ve svém účetním programu.',
      },
      {
        q: 'Kolik stojí Xtrix pro autoservis?',
        a: 'Prvních 7 dní máte CRM i asistentku zdarma a bez karty. Potom platíte měsíční tarif podle počtu návštěv; CRM a asistentka se platí zvlášť.',
      },
    ],
  },
  {
    key: 'fyzioterapie',
    field: 'physio',
    path: '/rezervacni-system-pro-fyzioterapii',
    title: 'Rezervační systém pro fyzioterapii a masáže — Xtrix',
    description: 'Online objednávky, série terapií jedním zápisem, balíčky návštěv a rozvrh terapeutů i místností. Rezervační systém pro fyzioterapeuty a masérská studia.',
    eyebrow: 'Fyzioterapie · Masáže · Rehabilitační cvičení',
    h1: 'Rezervační systém pro fyzioterapii',
    lead: 'Klienti se objednají sami a celou sérii terapií zapíšete jedním krokem. Víte, kolik terapií z balíčku zbývá, a mezi klienty se věnujete terapii, ne telefonu.',
    day: {
      label: 'Středa v praxi',
      rows: [
        { time: '8:00', service: 'Vstupní vyšetření', person: 'Mgr. Petra', online: true },
        { time: '9:00', service: 'Terapie zad, 3/10', person: 'Mgr. Petra' },
        { time: '10:30', service: 'Sportovní masáž', person: 'Petr' },
        { time: '13:00', service: 'Cvičení s terapeutem', person: 'Mgr. Petra' },
        { time: '17:00', service: 'Lymfatická masáž', person: 'Petr', online: true },
      ],
    },
    pains: [
      {
        title: 'Deset terapií, deset telefonátů',
        text: 'Sérii zapíšete jedním krokem: každý týden, každé dva týdny nebo denně, tolikrát, kolikrát je potřeba. Když se jeden termín posune, ostatní zůstanou na místě.',
      },
      {
        title: 'Kolik terapií z balíčku zbývá',
        text: 'Balíček například deseti návštěv evidujete u klienta a každá návštěva z něj odečte jednu. Vždy víte, kolik jich klientovi zbývá.',
      },
      {
        title: 'Dva terapeuti, jedna místnost',
        text: 'Místnosti a lehátka zadáte i s počtem. Xtrix nenabídne čas, kdy je místnost obsazená, ani v rozvrhu, ani v online objednávce.',
      },
      {
        title: 'Noví klienti volají v době terapie',
        text: 'Rezervační odkaz dáte na web nebo do profilu na Googlu. Klient si vybere terapii, terapeuta a volný čas a objednávka se hned objeví v rozvrhu.',
      },
      {
        title: 'Zrušený termín zůstane prázdný',
        text: 'Připomínku e-mailem před termínem zapnete v nastavení. Když klient termín zruší, nabídnete ho dalším z pořadníku a potvrdit ho může jen jeden.',
      },
      {
        title: 'Stálí klienti',
        text: 'Věrnostní body nebo cashback, dárkové poukazy na masáž a historie návštěv v kartě klienta.',
      },
    ],
    screens: [
      { title: 'Rozvrh terapeutů', text: 'Den nebo týden po terapeutech a místnostech. Série je v rozvrhu vidět celá.' },
      { title: 'Karta klienta', text: 'Kontakty, návštěvy, zbývající terapie z balíčku a poznámky k objednávkám.' },
      { title: 'Asistentka Saška', text: '„Zapiš paní Novákovou na terapii každé úterý v 9, desetkrát.“ Hlasem nebo textem; zapíše, až plán potvrdíte.' },
    ],
    faq: [
      {
        q: 'Je Xtrix zdravotnický informační systém?',
        a: 'Ne. Xtrix řeší objednávky, klienty, balíčky a platby. Zdravotní záznamy o klientech veďte ve svém zdravotnickém systému.',
      },
      {
        q: 'Jde zapsat celou sérii terapií najednou?',
        a: 'Ano. U návštěvy zvolíte opakování a počet a Xtrix zapíše všechny termíny. Jednotlivé termíny pak můžete přesunout samostatně.',
      },
      {
        q: 'Musí se klient registrovat, aby se objednal?',
        a: 'Ne. Vybere terapii a čas, vyplní jméno a kontakt a objednávku odešle. Účet klienta je dobrovolný.',
      },
      {
        q: 'Pracuji sám jako fyzioterapeut. Vyplatí se mi to?',
        a: 'Ano. Při registraci zvolte samostatného specialistu: vlastní klienti, služby a rezervační stránka bez nastavování týmu.',
      },
      {
        q: 'Kolik stojí Xtrix pro fyzioterapii?',
        a: 'Prvních 7 dní máte CRM i asistentku zdarma a bez karty. Potom platíte měsíční tarif podle počtu návštěv; CRM a asistentka se platí zvlášť.',
      },
    ],
    notMedical: true,
  },
]

// the language of every page of a field, and the page at an address (main.tsx loads its words before drawing)
export const INDUSTRY_LOCALE = 'cs' as const
export function industryAt(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return INDUSTRY_PAGES.find(industry => industry.path === path)
}
