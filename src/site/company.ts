/** Facts from https://www.mirfo.ro/ (all five pages), read on 22 December 2026. The footer there says "© 2010". */
export const official = 'https://www.mirfo.ro/'
export const readOn = '22 decembrie 2026'
export const company = {
  name: 'Mirfo S.R.L.',
  tagline: 'Utilaje de balastieră și carieră',
  phone: { show: '0234 374 594', href: 'tel:+40234374594' },
  email: 'info@mirfo.ro',
  street: 'Str. Crinului nr. 15',
  town: '605200 Comănești, județul Bacău',
  area: 'Zona industrială Comănești',
  /** The area shown by the map on https://www.mirfo.ro/contact.html; it has no marker. */
  map: 'https://www.google.com/maps?ie=UTF8&ll=46.413955,26.463404&spn=0.020031,0.045447&t=h&z=15',
  contacts: [
    { role: 'Service Manager', name: 'Laurențiu Zaharia' },
    { role: 'General Manager', name: 'Zoltan Olti-Pasca' },
  ],
}

/** https://www.mirfo.ro/products.html: "Câteva exemple de utilaje". C = conice, F = cu fălci, I = cu impact. */
export const crushers = [
  ['Sandvik', 'CFI'],
  ['Svedala', 'CFI'],
  ['Metso', 'CFI'],
  ['Pegson', 'CFI'],
  ['Terex', 'CFI'],
  ['Nordberg', 'CF'],
  ['Symons', 'CF'],
  ['Telsmith', 'CF'],
  ['Brown Lenox & Co. Kue Ken', 'CF'],
  ['Dragon Babbitless', 'C'],
  ['Goodwin Barsby', 'F'],
  ['Parker Plant', 'F'],
  ['Barmac', 'I'],
  ['SBM', 'I'],
] as const

export const components = [
  'blindaje',
  'motoare vibratoare',
  'site',
  'reductoare',
  'role',
  'covoare de cauciuc',
  'curele de transmisie',
  'radiatoare',
]
export const control = [
  'detectoare de metal',
  'senzori cu infraroșu',
  'senzori cu ultrasunete',
  'senzori de rotație',
  'senzori de temperatură',
  'traductoare de putere',
  'traductoare de presiune',
  'convertizoare de frecvență',
  'cântare de bandă',
  'electromagneți',
  'magneți permanenți',
]
