import type { Lang } from '@/types'

/** Fixed words of the frame; everything else is in content/. */
export const STRINGS = {
  ro: {
    skip: 'Sari la conținut',
    home: 'FAUR, pagina de început',
    call: 'Sunați la',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    phone: 'Centrală',
    marketing: 'Marketing',
    contact: 'Contact',
    company: 'Societatea',
    person: 'om de 1,75 m',
    scaleNote: 'Gabarite la aceeași scară, lângă un om de 1,75 m.',
    onPage: 'Pe această pagină',
    notice: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
  },
  en: {
    skip: 'Skip to content',
    home: 'FAUR, front page',
    call: 'Call',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
    phone: 'Switchboard',
    marketing: 'Marketing',
    contact: 'Contact',
    company: 'The company',
    person: 'person 1.75 m tall',
    scaleNote: 'Overall sizes at one scale, next to a person 1.75 m tall.',
    onPage: 'On this page',
    notice: 'Redesign proposal made by Alacrity. Unofficial website; the official website:',
  },
} satisfies Record<Lang, unknown>
