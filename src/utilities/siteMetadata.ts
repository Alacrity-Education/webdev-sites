/** Site-wide metadata defaults. */
export const SITE_NAME = 'Biblioteca Județeană „I.A. Bassarabescu” Giurgiu'

export const SITE_TAGLINE =
  'Cărți de împrumut, sală de lectură, bibliotecă digitală și activități culturale la Giurgiu.'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og.jpg'

/** The institution's own website and catalogue. Everything transactional links there. */
export const OFFICIAL_SITE = 'https://www.bjgiurgiu.ro'
export const CATALOG_URL = 'http://81.196.247.118:81/opac'
export const CATALOG_SEARCH = `${CATALOG_URL}/search`

/** The full name would not fit in search results. */
export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle} | Biblioteca Județeană Giurgiu` : SITE_TITLE
