/** The two languages and every address of the site. Romanian lives at /, Hungarian at /hu. */
export type Lang = 'ro' | 'hu'
export type Text = Record<Lang, string>

export const ROUTES = {
  home: { ro: '', hu: '' },
  history: { ro: 'ansamblul', hu: 'egyuttes' },
  team: { ro: 'ansamblul/echipa', hu: 'egyuttes/tarsulat' },
  choreographers: { ro: 'ansamblul/coregrafi', hu: 'egyuttes/koreografusok' },
  association: { ro: 'ansamblul/pro-folk-dance', hu: 'egyuttes/pro-folk-dance' },
  shows: { ro: 'spectacole', hu: 'eloadasok' },
  programme: { ro: 'program', hu: 'program' },
  festivals: { ro: 'festivaluri', hu: 'fesztivalok' },
  tickets: { ro: 'bilete', hu: 'jegyek' },
  news: { ro: 'noutati', hu: 'hirek' },
  press: { ro: 'noutati/revista-presei', hu: 'hirek/sajto' },
  gallery: { ro: 'galerie', hu: 'galeria' },
  video: { ro: 'galerie/video', hu: 'galeria/videok' },
  contact: { ro: 'contact', hu: 'kapcsolat' },
} as const satisfies Record<string, Text>

export type PageKey = keyof typeof ROUTES

/** `id` is the last part of the address, for one show or one news item. */
export const href = (key: PageKey, lang: Lang, id?: string) =>
  `/${[lang === 'hu' ? 'hu' : '', ROUTES[key][lang], id ?? ''].filter(Boolean).join('/')}`

export const other = (lang: Lang): Lang => (lang === 'ro' ? 'hu' : 'ro')

export const OFFICIAL: Text = { ro: 'https://ansamblulmuresul.ro', hu: 'https://www.marosme.ro' }
export const TICKETS = 'https://bilete.visitmures.com/'
