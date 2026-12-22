/** The two languages and every address of the site. Romanian lives at /, Hungarian at /hu. */
export type Lang = 'ro' | 'hu'

export const ROUTES = {
  home: { ro: '', hu: '' },
  concerts: { ro: 'concerte', hu: 'hangversenyek' },
  tickets: { ro: 'bilete', hu: 'jegyek' },
  about: { ro: 'filarmonica', hu: 'filharmonia' },
  orchestra: { ro: 'filarmonica/orchestra', hu: 'filharmonia/zenekar' },
  choir: { ro: 'filarmonica/corul-mixt', hu: 'filharmonia/vegyeskar' },
  quartet: { ro: 'filarmonica/cvartetul-tiberius', hu: 'filharmonia/tiberius-vonosnegyes' },
  conductors: { ro: 'filarmonica/dirijori', hu: 'filharmonia/karmesterek' },
  festivals: { ro: 'festivaluri', hu: 'fesztivalok' },
  education: { ro: 'concerte-educative', hu: 'nevelohangversenyek' },
  gallery: { ro: 'galerie', hu: 'galeria' },
  news: { ro: 'noutati', hu: 'hirek' },
  contact: { ro: 'contact', hu: 'kapcsolat' },
  publicInfo: { ro: 'informatii-publice', hu: 'kozerdeku-informaciok' },
} as const satisfies Record<string, Record<Lang, string>>

export type PageKey = keyof typeof ROUTES

export const href = (key: PageKey, lang: Lang, id?: string) => {
  const path = [lang === 'hu' ? 'hu' : '', ROUTES[key][lang], id ?? ''].filter(Boolean).join('/')
  return `/${path}`
}

export const other = (lang: Lang): Lang => (lang === 'ro' ? 'hu' : 'ro')

export const OFFICIAL = 'https://www.filarmonicams.ro'
export const EVENTBOOK = 'https://eventbook.ro/program/filarmonica-de-stat-targu-mures'
export const SEAT_PLAN =
  'https://www.filarmonicams.ro/upload/Plan%20locuri-Sala%20mare%20a%20Palatului%20Culturii/grand_hall_web.pdf'
export const AUDIENCE_RULES =
  'https://www.filarmonicams.ro/upload/Regulamente/Regulament%20spectatori%20valabil%2001.12.2025.pdf'
export const MAP = 'https://www.openstreetmap.org/search?query=Palatul%20Culturii%20T%C3%A2rgu%20Mure%C8%99'
