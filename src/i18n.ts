/** The fixed words of the interface, in the two languages of the firm's site. Page texts are in content/. */
export type Lang = 'ro' | 'en'
export type Text = Record<Lang, string>

export const ui = {
  ro: {
    skip: 'Sari la conținut',
    home: 'pagina de început',
    call: 'Sunați la',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    pages: 'Pagini',
    language: 'English',
    languageLabel: 'Limbă',
    phone: 'Telefon și fax',
    mobile: 'Mobil',
    email: 'E-mail',
    address: 'Adresă',
    visit: 'Sunați înainte de a veni la această adresă.',
    missing: 'De completat de firmă',
  },
  en: {
    skip: 'Skip to content',
    home: 'home page',
    call: 'Call',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another website' },
    pages: 'Pages',
    language: 'Română',
    languageLabel: 'Language',
    phone: 'Phone and fax',
    mobile: 'Mobile',
    email: 'E-mail',
    address: 'Address',
    visit: 'Please phone before coming to this address.',
    missing: 'To be supplied by the company',
  },
} as const

/** Each page in the two languages. The language switch and the hreflang tags use this table. */
export const PAIRS: Text[] = [
  { ro: '/', en: '/en' },
  { ro: '/despre-noi', en: '/en/about-us' },
  { ro: '/portofoliu', en: '/en/portfolio' },
  { ro: '/curierat-transporturi', en: '/en/transport' },
  { ro: '/instalatii', en: '/en/plumbing-and-heating' },
  { ro: '/servicii-curatenie', en: '/en/cleaning' },
  { ro: '/amenajari', en: '/en/interiors' },
  { ro: '/contact', en: '/en/contact' },
]
