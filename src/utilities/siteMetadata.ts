/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'A.J.V.P.S. Bacău'

export const SITE_TAGLINE = 'Vânătoare și pescuit sportiv în județul Bacău'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_TAGLINE} | ${SITE_NAME}`

/** Social card image, 1200x630, relative to the site root. */
export const SITE_OG_IMAGE = '/og.png'

export const titleFor = (docTitle?: string | null): string =>
  !docTitle ? SITE_TITLE : docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
