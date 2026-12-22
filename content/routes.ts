import type { Lang } from './site'

/** One address per page and language, the same as on the official site. */
export const PATHS = {
  home: ['/', '/en'],
  casa: ['/casa-funerara', '/en/casa-funerara'],
  casaSagului: ['/casa-funerara/casa-funerara-calea-sagului', '/en/casa-funerara/casa-funerara-calea-sagului'],
  casaEroilor: ['/casa-funerara/cimitirul-eroilor', '/en/casa-funerara/cimitirul-eroilor'],
  sali: ['/casa-funerara/sali-de-priveghi', '/en/casa-funerara/wake-rooms'],
  cimitire: ['/cimitire', '/en/cemeteries'],
  cimEroilor: ['/cimitire/cimitirul-eroilor', '/en/cemeteries/cimitirul-eroilor'],
  cimStuparilor: ['/cimitire/cimitirul-stuparilor', '/en/cemeteries/cimitirul-stuparilor'],
  cimSagului: ['/cimitire/cimitirul-calea-sagului', '/en/cemeteries/cimitirul-calea-sagului'],
  articole: ['/articole-funerare', '/en/articole-funerare'],
  accesorii: ['/articole-funerare/accesorii-funerare', '/en/articole-funerare/accesorii-funerare'],
  flori: ['/articole-funerare/aranjamente-florale', '/en/articole-funerare/aranjamente-florale'],
  sicrie: ['/articole-funerare/sicrie', '/en/articole-funerare/sicrie'],
  monumente: ['/monumente-funerare', '/en/monumente-funerare'],
  servicii: ['/servicii-funerare', '/en/servicii-funerare'],
  camera: ['/servicii-funerare/camera-frigorifica', '/en/servicii-funerare/camera-frigorifica'],
  capac: ['/servicii-funerare/capac-frigorific', '/en/servicii-funerare/capac-frigorific'],
  transport: ['/servicii-funerare/transport-funerar', '/en/servicii-funerare/transport-funerar'],
  capele: ['/servicii-funerare/depunere-la-capela', '/en/servicii-funerare/depunere-la-capela'],
  acte: ['/servicii-funerare/eliberare-acte', '/en/servicii-funerare/eliberare-acte'],
  ajutor: ['/servicii-funerare/ajutorul-de-inmormantare', '/en/servicii-funerare/ajutorul-de-inmormantare'],
  alte: ['/servicii-funerare/alte-servicii-funerare', '/en/servicii-funerare/alte-servicii-funerare'],
  contact: ['/contact', '/en/contact'],
} as const

export type PageId = keyof typeof PATHS
export const IDS = Object.keys(PATHS) as PageId[]
export const path = (id: PageId, lang: Lang): string => PATHS[id][lang === 'ro' ? 0 : 1]

/** The menu groups of the official site, in its order. The first page of a group is its own page. */
export const GROUPS = {
  casa: ['casa', 'casaSagului', 'casaEroilor', 'sali'],
  cimitire: ['cimitire', 'cimEroilor', 'cimStuparilor', 'cimSagului'],
  articole: ['articole', 'accesorii', 'flori', 'sicrie'],
  servicii: ['servicii', 'camera', 'capac', 'transport', 'capele', 'acte', 'ajutor', 'alte'],
} as const satisfies Record<string, readonly PageId[]>
export type GroupId = keyof typeof GROUPS
export const groupOf = (id: PageId) =>
  (Object.keys(GROUPS) as GroupId[]).find((g) => (GROUPS[g] as readonly PageId[]).includes(id))
export const TOP: PageId[] = ['home', 'casa', 'cimitire', 'articole', 'monumente', 'servicii', 'contact']
