export type Lang = 'ro' | 'en'

/** Words of the interface. Page text is in content/. */
export const T = {
  ro: {
    skip: 'Sari la conținut',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    home: 'Intact Serv, prima pagină',
    other: { label: 'English', href: '/en', lang: 'en' },
    contact: 'Contact',
    phone: 'Telefon',
    workshop: 'Stingătoare',
    fax: 'Fax',
    email: 'E-mail',
    address: 'Adresă',
    map: 'Caută adresa pe hartă',
    missing: 'De completat:',
    pages: 'Pagini',
    notice: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
  },
  en: {
    skip: 'Skip to content',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
    home: 'Intact Serv, English page',
    other: { label: 'Română', href: '/', lang: 'ro' },
    contact: 'Contact',
    phone: 'Phone',
    workshop: 'Fire extinguishers',
    fax: 'Fax',
    email: 'E-mail',
    address: 'Address',
    map: 'Search for the address on a map',
    missing: 'To be completed:',
    pages: 'On this page',
    notice: 'Redesign proposal by Alacrity. Unofficial site; the official site is:',
  },
} as const
