import type { Lang } from './types'

/** Words of the interface. Page text is in content/. */
export const T = {
  ro: {
    skip: 'Sari la conținut',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    home: 'pagina de început',
    call: 'Sunați la secretariat, 031 805 6943',
    other: { short: 'EN', name: 'English version', lang: 'en', href: '/en' },
    pages: 'Pagini',
    external: 'pe alt site',
    footer: 'în subsol',
  },
  en: {
    skip: 'Skip to content',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
    home: 'home page',
    call: 'Call the office, +40 31 805 6943',
    other: { short: 'RO', name: 'Versiunea în română', lang: 'ro', href: '/' },
    pages: 'On this page',
    external: 'on another site',
    footer: 'footer',
  },
} as const satisfies Record<Lang, unknown>
