/** Site-wide metadata defaults. */
export const SITE_NAME = 'Școala Populară de Arte „George Enescu” Botoșani'

export const SITE_TAGLINE = 'Muzică, arte vizuale, dans, teatru și meșteșuguri, la Botoșani și în județ'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og.jpg'

/** The school's own website, named in every footer. */
export const OFFICIAL_SITE = 'https://scoaladeartebotosani.ro/'

export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle} | ${SITE_NAME}` : SITE_TITLE
