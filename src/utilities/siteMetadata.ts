/** Site-wide metadata defaults. */
export const SITE_NAME = 'Clubul Alpin Român'

export const SITE_TAGLINE =
  'Clubul Alpin Român, fondat în 1934, membru UIAA din 1937: înscriere, asigurare, cursuri, Căminul Alpin, Refugiul Coștila și noutăți.'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og.jpg'

/** The club's own website. */
export const OFFICIAL_SITE = 'https://clubulalpinroman.ro/'

export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle} | ${SITE_NAME}` : SITE_TITLE
