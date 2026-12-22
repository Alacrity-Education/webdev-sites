/** Site-wide metadata defaults. */
export const SITE_NAME = 'Biblioteca Județeană „Alexandru Odobescu” Călărași'

/** The library's own slogan, from its 2026 posters. */
export const SITE_TAGLINE = 'O bibliotecă. Mii de universuri'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og.png'

/** The institution's own website and catalogue. */
export const OFFICIAL_SITE = 'https://www.bjcalarasi.ro'
export const CATALOG_URL = 'https://www.tinread.bjcalarasi.ro/opac'

/** The full name would not fit in search results. */
export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle} | Biblioteca Județeană Călărași` : SITE_TITLE
