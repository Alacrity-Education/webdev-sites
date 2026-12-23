import type { Lang } from '@/types'

/** Fixed words of the frame; everything else is in content/. */
export const STRINGS = {
  ro: {
    skip: 'Sari la conținut',
    home: 'Metalsil Prod, pagina de început',
    call: 'Sunați la',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    mobile: 'Telefon mobil',
    email: 'E-mail',
    address: 'Adresă',
    contact: 'Contact',
    pages: 'Pagini',
    write: 'Scrieți un e-mail',
    todo: 'De completat',
    gallery: { enlarge: 'Măriți fotografia', dialog: 'Fotografie mărită', of: 'din', back: 'Înapoi', next: 'Înainte', close: 'Închide' },
    notice: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
  },
  en: {
    skip: 'Skip to content',
    home: 'Metalsil Prod, front page',
    call: 'Call',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
    mobile: 'Mobile phone',
    email: 'E-mail',
    address: 'Address',
    contact: 'Contact',
    pages: 'Pages',
    write: 'Write an e-mail',
    todo: 'To be completed',
    gallery: { enlarge: 'Enlarge the photo', dialog: 'Enlarged photo', of: 'of', back: 'Back', next: 'Next', close: 'Close' },
    notice: 'Redesign proposal made by Alacrity. Unofficial website; the official website:',
  },
} satisfies Record<Lang, unknown>
