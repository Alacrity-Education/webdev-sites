/** Languages and addresses. One table, so the language switch always leads to the same page. */
export const LANGS = ['ro', 'en', 'de'] as const
export type Lang = (typeof LANGS)[number]
export type PageKey = 'home' | 'nou' | 'pizza' | 'paste' | 'salate' | 'desert' | 'bauturi' | 'meniu' | 'contact' | 'despre'

const SLUGS: Record<Exclude<PageKey, 'home'>, Record<Lang, string>> = {
  nou: { ro: 'nou', en: 'new', de: 'neu' },
  pizza: { ro: 'pizza', en: 'pizza', de: 'pizza' },
  paste: { ro: 'paste', en: 'pasta', de: 'pasta' },
  salate: { ro: 'salate', en: 'salads', de: 'salate' },
  desert: { ro: 'desert', en: 'sweets', de: 'nachtisch' },
  bauturi: { ro: 'bauturi', en: 'drinks', de: 'getranke' },
  meniu: { ro: 'meniu', en: 'menu', de: 'speisekarte' },
  contact: { ro: 'contact', en: 'contact-us', de: 'kontakt' },
  despre: { ro: 'despre-noi', en: 'about-us', de: 'uber-uns' },
}
export const PAGE_KEYS = Object.keys(SLUGS) as Exclude<PageKey, 'home'>[]

export const slugOf = (key: PageKey, lang: Lang) => (key === 'home' ? '' : SLUGS[key][lang])
export const href = (key: PageKey, lang: Lang) => `${lang === 'ro' ? '' : `/${lang}`}/${slugOf(key, lang)}`.replace(/(.)\/$/, '$1')
export const keyOf = (slug: string, lang: Lang) => PAGE_KEYS.find((k) => SLUGS[k][lang] === slug)

/** The same page in another language, from the address in the browser. */
export const translate = (path: string, to: Lang) => {
  const clean = path.replace(/\/$/, '') || '/'
  for (const from of LANGS) for (const key of ['home', ...PAGE_KEYS] as PageKey[]) if (href(key, from) === clean) return href(key, to)
  return href('home', to)
}

/** Text that differs by language, or one text for all. */
export type Text = string | Record<Lang, string>
export const say = (t: Text, lang: Lang) => (typeof t === 'string' ? t : t[lang])
