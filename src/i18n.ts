export const LANGS = ['ro', 'en'] as const
export type Lang = (typeof LANGS)[number]

/** Words of the interface. Page text is in content/. */
export const T = {
  ro: {
    skip: 'Sari la conținut',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    home: 'Vinaria SA, prima pagină',
    language: 'Limba',
    contact: 'Contact',
    more: 'Pagini',
    phone: 'Telefon',
    fax: 'Fax',
    email: 'E-mail',
    address: 'Adresa',
    map: 'Adresa pe Google Maps',
    taxId: 'CUI',
    register: 'Registrul Comerțului',
    missing: 'De completat:',
    partners: 'Parteneri',
  },
  en: {
    skip: 'Skip to content',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
    home: 'Vinaria SA, home page',
    language: 'Language',
    contact: 'Contact',
    more: 'Pages',
    phone: 'Phone',
    fax: 'Fax',
    email: 'E-mail',
    address: 'Address',
    map: 'Address on Google Maps',
    taxId: 'Tax ID (CUI)',
    register: 'Trade Register',
    missing: 'To be completed:',
    partners: 'Partners',
  },
} as const
