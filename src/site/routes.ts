/** The two languages and every address of the site. Romanian lives at /, English at /en, on the official site's own paths where it has them. */
export type Lang = 'ro' | 'en'

export const ROUTES = {
  home: { ro: '', en: '' },
  events: { ro: 'evenimente', en: 'events' },
  tickets: { ro: 'bilete', en: 'tickets' },
  history: { ro: 'despre-noi/istoric', en: 'about-us/history' },
  orchestra: { ro: 'despre-noi/orchestra', en: 'about-us/orchestra' },
  choir: { ro: 'despre-noi/corul', en: 'about-us/choir' },
  management: { ro: 'despre-noi/conducere', en: 'about-us/management' },
  conductors: { ro: 'despre-noi/dirijori', en: 'about-us/conductors' },
  careers: { ro: 'despre-noi/cariere', en: 'about-us/careers' },
  news: { ro: 'articole', en: 'articles' },
  projects: { ro: 'proiecte-culturale', en: 'cultural-projects' },
  education: { ro: 'educatie', en: 'education' },
  info: { ro: 'informatii-publice', en: 'public-information' },
  hire: { ro: 'informatii-publice/rezervare-spatii', en: 'public-information/venue-hire' },
  contact: { ro: 'contact', en: 'contact' },
} as const satisfies Record<string, Record<Lang, string>>

export type PageKey = keyof typeof ROUTES

export const href = (key: PageKey, lang: Lang, id?: string) =>
  `/${[lang === 'en' ? 'en' : '', ROUTES[key][lang], id ?? ''].filter(Boolean).join('/')}`

export const other = (lang: Lang): Lang => (lang === 'ro' ? 'en' : 'ro')

export const routeOf = (lang: Lang, segments: string[]): { page: PageKey; id?: string } | null => {
  const p = segments.join('/')
  for (const [k, v] of Object.entries(ROUTES)) if (v[lang] === p) return { page: k as PageKey }
  if (segments.length === 2 && segments[0] === ROUTES.events[lang]) return { page: 'events', id: segments[1] }
  return null
}

export const OFFICIAL = 'https://www.filarmonicaarad.ro'
export const UPLOADS = `${OFFICIAL}/wp-content/uploads/`
export const BILETE = 'https://www.bilete.ro/categorii/cultural/filarmonica-arad/'
export const FACEBOOK = 'https://www.facebook.com/Filarmonica-Arad-618147068326925/'
export const SEAT_PLAN = `${UPLOADS}2025/07/sala-fila-2025.pdf`
export const MAP = 'https://www.openstreetmap.org/search?query=Palatul%20Cultural%20Arad'
