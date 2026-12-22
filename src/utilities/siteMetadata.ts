/** Site-wide metadata defaults. */
export const SITE_NAME = 'Biblioteca Județeană „Panait Istrati” Brăila'

export const SITE_TAGLINE =
  'Cărți de împrumut, ludotecă, mediatecă, sală de lectură, makerspace și colecții speciale la Brăila.'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og.jpg'

/** The institution's own website and catalogue. Everything transactional links there. */
export const OFFICIAL_SITE = 'https://www.bjbraila.ro'
export const CATALOG_URL = 'https://toread.bjbraila.ro/opac'

/** The full name would not fit in search results. */
export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle} | Biblioteca Județeană Brăila` : SITE_TITLE
