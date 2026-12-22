/** Site-wide metadata defaults. */
export const SITE_NAME = 'Școala Populară de Arte „Tudor Jarda” Cluj-Napoca'

export const SITE_TAGLINE = 'Cursuri de muzică, artă dramatică, coregrafie și arte vizuale'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og.jpg'

/** The school's own website, named in every footer. */
export const OFFICIAL_SITE = 'https://www.scoaladearte.ro/'

export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle} | Școala de Arte Cluj-Napoca` : SITE_TITLE
