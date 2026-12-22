/** The three languages and every address of the site. Hungarian lives at /, Romanian at /ro, English at /en. */
export type Lang = 'hu' | 'ro' | 'en'
export const LANGS: Lang[] = ['hu', 'ro', 'en']
export type Text = Record<Lang, string>

export const ROUTES = {
  home: { hu: '', ro: '', en: '' },
  products: { hu: 'termekek', ro: 'produse', en: 'products' },
  tiltTurn: { hu: 'termekek/buko-nyilo-ablakok', ro: 'produse/ferestre-oscilo-batante', en: 'products/tilt-and-turn-windows' },
  tiltSlide: { hu: 'termekek/tolo-buko-ablakok', ro: 'produse/ferestre-oscilo-culisante', en: 'products/tilt-and-slide-windows' },
  liftSlide: { hu: 'termekek/emelotolo-teraszkijarat', ro: 'produse/culisante-cu-ridicare', en: 'products/lift-and-slide-windows' },
  entrance: { hu: 'termekek/bejarati-ajtozarak', ro: 'produse/broaste-usi-intrare', en: '' },
  interior: { hu: 'termekek/belteri-ajtozarak', ro: 'produse/broaste-usi-interioare', en: '' },
  hinges: { hu: 'termekek/pantok', ro: 'produse/balamale', en: 'products/hinges' },
  cylinders: { hu: 'termekek/cilinderek', ro: 'produse/cilindri', en: 'products/cylinders' },
  weatherBars: { hu: 'termekek/vizvetok', ro: 'produse/lacrimare', en: 'products/weather-bars' },
  shutters: { hu: 'termekek/zsalugater-vasazat', ro: 'produse/feronerie-obloane', en: '' },
  screws: { hu: 'termekek/csavarok', ro: 'produse/suruburi', en: 'products/screws' },
  more: { hu: 'termekek/tomitok-kilincsek-szunyoghalok', ro: 'produse/etansare-manere-plase', en: 'products/sealants-handles-nets' },
  catalogues: { hu: 'katalogusok', ro: 'cataloage', en: 'catalogues' },
  about: { hu: 'rolunk', ro: 'contact', en: 'about-us' },
} as const satisfies Record<string, Text>

export type PageKey = keyof typeof ROUTES
export const PAGES = Object.keys(ROUTES) as PageKey[]

/** The official website has no English text for these, so English links lead to the Romanian page. */
export const NOT_IN_ENGLISH: PageKey[] = ['entrance', 'interior', 'shutters']
export const hasPage = (key: PageKey, lang: Lang) => lang !== 'en' || !NOT_IN_ENGLISH.includes(key)
export const pagesIn = (lang: Lang) => PAGES.filter((k) => hasPage(k, lang))

export const href = (key: PageKey, lang: Lang, hash = ''): string => {
  const l = hasPage(key, lang) ? lang : 'ro'
  return `/${[l === 'hu' ? '' : l, ROUTES[key][l]].filter(Boolean).join('/')}${hash && `#${hash}`}`
}

/** Where the language switch leads: the same page, or the product list if English has none. */
export const sameIn = (key: PageKey, lang: Lang) => href(hasPage(key, lang) ? key : 'products', lang)

export const t = (lang: Lang) => <T,>(hu: T, ro: T, en: T): T => ({ hu, ro, en })[lang]

export const OFFICIAL = 'https://www.pegazus.ro/'
/** The day the official website was read. */
export const READ: Text = { hu: '2026. december 22.', ro: '22 decembrie 2026', en: '22 December 2026' }
