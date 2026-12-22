/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Centrul Cultural „Dunărea de Jos” Galați'

export const SITE_TAGLINE = 'Școala de Arte, editură, folclor și fanfară'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME}: ${SITE_TAGLINE}`

/** Social card image, 1200x630, relative to the site root. */
export const SITE_OG_IMAGE = '/og.jpg'

export const titleFor = (docTitle?: string | null): string =>
  !docTitle ? SITE_TITLE : docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
