import type { Lang } from './types'

/** Words of the layout. The text of the pages is in content/. */
const WORDS = {
  skip: ['Sari la conținut', 'Skip to content'],
  homeLink: ['pagina de început', 'home page'],
  call: ['Sunați la', 'Call'],
  menu: ['Meniu principal', 'Main menu'],
  open: ['Meniu', 'Menu'],
  close: ['Închide', 'Close'],
  external: ['pe alt site', 'on another site'],
  pages: ['Pagini', 'Pages'],
  links: ['Legături', 'Links'],
  todo: ['De completat', 'To be supplied'],
  services: ['Servicii', 'Services'],
  facts: ['Pe scurt', 'At a glance'],
  steps: ['Ordinea lucrului', 'Order of work'],
  inForce: [
    'Cereți agrementul și documentele în vigoare pentru sistemul ales.',
    'Ask for the approval and documents currently in force for the system you choose.',
  ],
  systemsFor: ['Sisteme din prezentare', 'Systems in the presentation'],
  worksWith: ['Proiecte', 'Projects'],
  otherServices: ['Din aceeași grupă', 'In the same group'],
  approved: ['Agrement românesc', 'Romanian approval'],
  number: ['Numărul', 'Number'],
  building: ['Clădirea cu numere', 'The numbered building'],
  pick: ['Alegeți un număr din desen.', 'Choose a number in the drawing.'],
  letter: ['Scrisoarea de recomandare', 'Recommendation letter'],
  readLetter: ['Citiți scrisoarea', 'Read the letter'],
  period: ['Perioada', 'Period'],
  project: ['Lucrarea', 'Project'],
  company: ['Compania', 'Company'],
  building2: ['Clădirea', 'Building'],
  works: ['Ce am executat', 'What we did'],
  onRequest: ['Detalii la telefon', 'Details by phone'],
  watch: ['Vedeți filmul pe YouTube', 'Watch the film on YouTube'],
  phoneFirst: ['Telefon', 'Phone'],
} as const satisfies Record<string, readonly [string, string]>

export const word = (lang: Lang, key: keyof typeof WORDS): string => WORDS[key][lang === 'ro' ? 0 : 1]
export const PRESENTATION = { ro: '/prezentarea-serviciilor', en: '/en/service-presentation' } as const
export const RECOMMENDATIONS = { ro: '/recomandari', en: '/en/recommendations' } as const
export const SERVICES = { ro: '/servicii', en: '/en/services' } as const
export const HOME = { ro: '/', en: '/en' } as const
