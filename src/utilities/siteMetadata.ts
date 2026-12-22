/** Site-wide metadata defaults. */
export const SITE_NAME = 'Biblioteca Județeană „Panait Cerna” Tulcea'

export const SITE_TAGLINE = 'Cartea – pilonul viitorului tău!'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og.jpg'

/** The institution's own website and catalogue. Everything transactional links there. */
export const OFFICIAL_SITE = 'https://tulcealibrary.ro'
export const CATALOG_URL = 'https://tinread.tulcealibrary.ro/opac'

/** `Titlu | Biblioteca Județeană Tulcea`: the full name would not fit in search results. */
export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle} | Biblioteca Județeană Tulcea` : SITE_TITLE
