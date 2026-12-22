/** Languages, page addresses and the few words the components need. Safe for client components. */
export const LANGS = ['en', 'ro'] as const
export type Lang = (typeof LANGS)[number]

/** One row for each page. English is at the root, as on the company's own website. */
export const ROUTES = {
  home: { en: '/', ro: '/ro' },
  activities: { en: '/main-activities', ro: '/ro/activitati-principale' },
  quality: { en: '/quality', ro: '/ro/calitate' },
  products: { en: '/products', ro: '/ro/produse' },
  research: { en: '/research-development', ro: '/ro/cercetare-dezvoltare' },
  contact: { en: '/contact', ro: '/ro/contact' },
} as const satisfies Record<string, Record<Lang, string>>
export type PageKey = keyof typeof ROUTES

export const pathOf = (key: PageKey, lang: Lang): string => ROUTES[key][lang]
/** The same page in another language, or that language's front page. */
export const counterpart = (path: string, lang: Lang): string => {
  const clean = path.replace(/\/$/, '') || '/'
  const row = Object.values(ROUTES).find((r) => (Object.values(r) as string[]).includes(clean))
  return (row ?? ROUTES.home)[lang]
}

export const UI = {
  en: {
    name: 'English',
    locale: 'en_GB',
    skip: 'Skip to content',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
    languages: 'Language',
    call: 'Call',
    phone: 'Phone',
    address: 'Address',
    email: 'E-mail',
    contact: 'Contact details',
    missing: 'To be completed:',
    pages: 'Pages',
    official: 'On the official website',
    offer: 'Ask for an offer',
    offerFor: 'for',
    subject: 'Request for an offer',
  },
  ro: {
    name: 'Română',
    locale: 'ro_RO',
    skip: 'Sari la conținut',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    languages: 'Limba',
    call: 'Sunați',
    phone: 'Telefon',
    address: 'Adresă',
    email: 'E-mail',
    contact: 'Date de contact',
    missing: 'De completat:',
    pages: 'Pagini',
    official: 'Pe site-ul oficial',
    offer: 'Cereți o ofertă',
    offerFor: 'pentru',
    subject: 'Cerere de ofertă',
  },
}
