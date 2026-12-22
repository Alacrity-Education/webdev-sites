/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Baroul Călărași'

export const SITE_TAGLINE = 'Avocați, asistență judiciară, examene, taxe și hotărâri'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`

/** Social card image, 1200x630: the emblem and the name. */
export const SITE_OG_IMAGE = '/og.png'

/** Titles a page: `Its title | Baroul Călărași`. */
export const titleFor = (docTitle?: string | null): string =>
  !docTitle || docTitle === SITE_NAME ? SITE_TITLE : `${docTitle} | ${SITE_NAME}`
