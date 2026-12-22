/** Site-wide metadata defaults. */
export const SITE_NAME = 'Biblioteca Județeană „Paul Iorgovici” Caraș-Severin'

export const SITE_TAGLINE =
  'Biblioteca publică a Reșiței și a județului Caraș-Severin: împrumut de carte, sală de lectură, fondul Banatica, secții în engleză, franceză și germană.'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og.jpg'

/** The institution's own website and catalogue. Everything transactional links there. */
export const OFFICIAL_SITE = 'https://www.bjcs.ro'
export const CATALOG_URL = 'https://ebibliophil.ro/bjcs'

/** `Titlu | Biblioteca „Paul Iorgovici”`: the full name would not fit in search results. */
export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle.replace(/\u2060/g, '')} | Biblioteca Județeană „Paul Iorgovici”` : SITE_TITLE
