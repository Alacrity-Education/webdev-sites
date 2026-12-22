/** Site-wide metadata defaults. */
export const SITE_NAME = 'Biblioteca Județeană „V.A. Urechia” Galați'

export const SITE_TAGLINE =
  'Program, permis, împrumut, catalog online și manifestări la filialele Bibliotecii Județene „V.A. Urechia” din Galați.'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og.jpg'

/** The institution's own website and catalogue. Everything transactional links there. */
export const OFFICIAL_SITE = 'https://www.bvau.ro'
export const CATALOG_URL = 'https://tinread.bvau.ro/opac'

/** The full name would not fit in search results. */
export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle} | Biblioteca „V.A. Urechia” Galați` : SITE_TITLE
