export type Lang = 'ro' | 'hu' | 'en'
export type PageKey = 'home' | 'about' | 'products' | 'contact'
export const LANGS: Lang[] = ['ro', 'hu', 'en']
export const LANG_NAMES: Record<Lang, string> = { ro: 'Română', hu: 'Magyar', en: 'English' }

/** Every address of the site. English has one page, as the original has only the "About us" text in English. */
export const PATHS: Record<Lang, Partial<Record<PageKey, string>> & { home: string }> = {
  ro: { home: '/', about: '/despre-noi', products: '/produse', contact: '/contact' },
  hu: { home: '/hu', about: '/hu/rolunk', products: '/hu/termekek', contact: '/hu/kapcsolat' },
  en: { home: '/en' },
}

const last = (path: string) => path.split('/').pop()!
export const slugs = (lang: Lang) =>
  Object.entries(PATHS[lang]).filter(([key]) => key !== 'home').map(([, path]) => ({ slug: last(path) }))
export const keyOf = (lang: Lang, slug: string) =>
  Object.entries(PATHS[lang]).find(([, path]) => last(path) === slug)![0] as PageKey
