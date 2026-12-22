/** Languages, page addresses and the few words the components need. Safe for client components. */
export const LANGS = ['ro', 'hu', 'en'] as const
export type Lang = (typeof LANGS)[number]

/** One row for each page. Every link, the language switch and the page list use this table. */
export const ROUTES = {
  home: { ro: '/', hu: '/hu', en: '/en' },
  about: { ro: '/despre-noi', hu: '/hu/rolunk', en: '/en/about' },
  accreditation: { ro: '/acreditari', hu: '/hu/tanusitvanyok', en: '/en/accreditations' },
  // Published by the laboratory only in Romanian.
  rights: { ro: '/drepturile-pacientilor' },
  links: { ro: '/contacte-utile', hu: '/hu/hasznos-kapcsolatok', en: '/en/useful-links' },
  tests: { ro: '/analize', hu: '/hu/vizsgalatok', en: '/en/investigations' },
  opinion: { ro: '/parerea-dumneavoastra', hu: '/hu/velemeny', en: '/en/opinion' },
  results: { ro: '/rezultate', hu: '/hu/eredmenyek', en: '/en/results' },
  contact: { ro: '/contact', hu: '/hu/kapcsolat', en: '/en/contact' },
} as const satisfies Record<string, { ro: string } & Partial<Record<Lang, string>>>
export type PageKey = keyof typeof ROUTES

/** The page in this language, or in Romanian when it exists only there. */
export const pathOf = (key: PageKey, lang: Lang) => {
  const row: { ro: string } & Partial<Record<Lang, string>> = ROUTES[key]
  return row[lang] ?? row.ro
}
/** The same page in another language, or that language's front page. */
export const counterpart = (path: string, lang: Lang): string => {
  const clean = path.replace(/\/$/, '') || '/'
  const row = Object.values(ROUTES).find((r) => (Object.values(r) as string[]).includes(clean)) as Partial<Record<Lang, string>> | undefined
  return row?.[lang] ?? ROUTES.home[lang]
}

const roCount = (n: number) => (n === 1 ? '1 analiză' : `${n} ${n % 100 === 0 || n % 100 > 19 ? 'de ' : ''}analize`)

export const UI = {
  ro: {
    name: 'Română',
    locale: 'ro_RO',
    skip: 'Sari la conținut',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    languages: 'Limba',
    call: 'Sunați',
    phone: 'Telefon-fax',
    mobile: 'Mobil',
    address: 'Adresă',
    email: 'E-mail',
    form: 'Formular de contact',
    formLink: 'pe site-ul oficial',
    route: 'Traseu',
    missing: 'De completat:',
    otherPages: 'Alte pagini',
    home: 'Prima pagină',
    hoursAndAddress: 'Program și adresă',
    search: 'Căutați o analiză',
    searchButton: 'Căutați',
    example: 'de exemplu',
    group: 'Grupa',
    all: 'Toate',
    wholeList: 'Toată lista',
    onlyInsured: 'Doar analizele contractate cu CJAS Mureș',
    insured: 'CJAS Mureș',
    nothing: 'Nicio analiză găsită.',
    tryAgain: 'Încercați alt cuvânt sau întrebați la telefon,',
    showAll: 'Arătați toată lista',
    count: roCount,
  },
  hu: {
    name: 'Magyar',
    locale: 'hu_RO',
    skip: 'Ugrás a tartalomra',
    menu: { nav: 'Főmenü', open: 'Menü', close: 'Bezárás', external: 'másik oldalon' },
    languages: 'Nyelv',
    call: 'Hívás:',
    phone: 'Telefon-fax',
    mobile: 'Mobil',
    address: 'Cím',
    email: 'E-mail',
    form: 'Kapcsolati űrlap',
    formLink: 'a hivatalos oldalon',
    route: 'Útvonal',
    missing: 'Kiegészítendő:',
    otherPages: 'További oldalak',
    home: 'Kezdőlap',
    hoursAndAddress: 'Program és cím',
    search: 'Vizsgálat keresése',
    searchButton: 'Keresés',
    example: 'például',
    group: 'Csoport',
    all: 'Mind',
    wholeList: 'Teljes lista',
    onlyInsured: 'Csak a Maros megyei biztosítóval (CJAS Mureș) szerződött vizsgálatok',
    insured: 'CJAS Mureș',
    nothing: 'Nincs találat.',
    tryAgain: 'Próbáljon másik szót, vagy érdeklődjön telefonon:',
    showAll: 'Teljes lista megjelenítése',
    count: (n: number) => `${n} vizsgálat`,
  },
  en: {
    name: 'English',
    locale: 'en_GB',
    skip: 'Skip to content',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
    languages: 'Language',
    call: 'Call',
    phone: 'Phone and fax',
    mobile: 'Mobile',
    address: 'Address',
    email: 'E-mail',
    form: 'Contact form',
    formLink: 'on the official website',
    route: 'Directions',
    missing: 'To be completed:',
    otherPages: 'Other pages',
    home: 'Home',
    hoursAndAddress: 'Hours and address',
    search: 'Search for a test',
    searchButton: 'Search',
    example: 'for example',
    group: 'Group',
    all: 'All',
    wholeList: 'Full list',
    onlyInsured: 'Only tests contracted with CJAS Mureș, the county health insurance house',
    insured: 'CJAS Mureș',
    nothing: 'No test found.',
    tryAgain: 'Try another word or ask by phone,',
    showAll: 'Show the full list',
    count: (n: number) => (n === 1 ? '1 test' : `${n} tests`),
  },
}
