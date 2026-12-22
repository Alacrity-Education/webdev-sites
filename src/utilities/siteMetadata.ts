/** Site-wide metadata defaults. */
export const SITE_NAME = 'Biblioteca Județeană „Ion Heliade Rădulescu” Dâmbovița'

export const SITE_TAGLINE =
  'Cărți de împrumut, săli de lectură, internet și evenimente culturale la Târgoviște.'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og.jpg'

/** The institution's own website and catalogue. Everything transactional links there. */
export const OFFICIAL_SITE = 'https://www.bjdb.ro'
export const CATALOG_URL = 'http://catalog.bjdb.ro'

/** `Titlu | Biblioteca Județeană Dâmbovița`: the full name would not fit in search results. */
export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle} | Biblioteca Județeană Dâmbovița` : SITE_TITLE
