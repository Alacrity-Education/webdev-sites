export type Lang = 'ro' | 'en'

export const SITE_NAME = 'Bucharest East Logistic Center'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL: Record<Lang, string> = {
  ro: 'https://archonto-casa.ro/',
  en: 'https://archonto-casa.ro/eng/index.php',
}

/** ro "home" → "/", en "contact" → "/en/contact" */
export const addressOf = (lang: Lang, slug: string) =>
  `${lang === 'en' ? '/en' : ''}${slug === 'home' ? '' : `/${slug}`}` || '/'
/** "021 345 02 76" and "+40 21 345 02 76" → "tel:+40213450276" */
export const tel = (phone: string) => `tel:+${phone.startsWith('+') ? '' : '4'}${phone.replace(/\D/g, '')}`
/** Keeps a phone number, "nr. 256" and "1.500 m²" on one line. */
export const tight = (s: string) =>
  s
    .replace(/(\d) (?=\d{3}\b|\d{2}\b)/g, '$1\u00a0')
    .replace(/\b(nr\.|Bd\.|Sector|Poarta|Gate|aprox\.|approx\.) (?=[\p{L}\d])/gu, '$1\u00a0')
    .replace(/(\d) (?=(m²|m|km|t\/m²)(?![\p{L}\d]))/gu, '$1\u00a0')
    .replace(/\b1 Decembrie 1918/g, '1\u00a0Decembrie\u00a01918')
    .replace(/(\d) × (?=\d)/g, '$1\u00a0×\u00a0')

export const T = {
  ro: {
    skip: 'Sari la conținut',
    home: 'pagina de început',
    call: 'Sunați',
    other: 'English',
    otherShort: 'EN',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    phone: 'Telefon',
    mobile: 'Mobil',
    fax: 'Fax',
    email: 'E-mail',
    address: 'Adresă',
    developer: 'Dezvoltator',
    register: 'Nr. Registrul Comerțului',
    taxId: 'CUI',
    map: 'Căutați adresa pe Google Maps',
    offer: 'Cereți o ofertă',
    pages: 'Pagini',
    missing: 'De completat:',
    plan: {
      hint: 'Atingeți compartimentele care vă interesează.',
      group: 'Planul halei: alegeți compartimente',
      office: 'Birouri',
      door: 'Ușă industrială 4 × 4 m',
      unit: 'Suprafețe în m²',
      chosen: 'Ați ales',
      total: 'suprafață de depozitare',
      clear: 'Goliți alegerea',
      mail: 'Cereți ofertă pe e-mail',
      subject: 'Cerere de ofertă',
      body: 'Bună ziua,\n\nMă interesează',
      bodyEnd: 'Vă rog să îmi spuneți dacă sunt disponibile și în ce condiții.\n',
      any: 'un spațiu în Bucharest East Logistic Center.',
      list: 'compartimentele',
    },
    profile: {
      ridge: '9,5 m',
      eave: '7,4 m',
      store: '6 m',
      note: '9,5 m la coamă, 7,4 m la streașină, depozitare până la 6 m înălțime, uși de 4 × 4 m. Desen schematic.',
    },
    viewer: { of: 'din', open: 'vedeți fotografia mare', full: 'Mărime întreagă', prev: 'Înapoi', next: 'Înainte', close: 'Închide' },
  },
  en: {
    skip: 'Skip to content',
    home: 'home page',
    call: 'Call',
    other: 'Română',
    otherShort: 'RO',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
    phone: 'Phone',
    mobile: 'Mobile',
    fax: 'Fax',
    email: 'E-mail',
    address: 'Address',
    developer: 'Developer',
    register: 'Trade Register no.',
    taxId: 'Fiscal code',
    map: 'Look up the address on Google Maps',
    offer: 'Ask for an offer',
    pages: 'Pages',
    missing: 'To be completed:',
    plan: {
      hint: 'Tap the compartments you are interested in.',
      group: 'Plan of the hall: choose compartments',
      office: 'Offices',
      door: 'Industrial door, 4 × 4 m',
      unit: 'Areas in m²',
      chosen: 'You chose',
      total: 'of storage space',
      clear: 'Clear',
      mail: 'Ask for an offer by e-mail',
      subject: 'Request for an offer',
      body: 'Hello,\n\nI am interested in',
      bodyEnd: 'Please let me know whether they are available and on what terms.\n',
      any: 'space in Bucharest East Logistic Center.',
      list: 'compartments',
    },
    profile: {
      ridge: '9.5 m',
      eave: '7.4 m',
      store: '6 m',
      note: '9.5 m at the ridge, 7.4 m at the eaves, storage up to 6 m high, doors of 4 × 4 m. Schematic drawing.',
    },
    viewer: { of: 'of', open: 'open the large photo', full: 'Full size', prev: 'Previous', next: 'Next', close: 'Close' },
  },
}
