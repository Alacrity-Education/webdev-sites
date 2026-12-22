import fund from '../../content/globals/casa.json'

/** Site-wide metadata defaults. The name comes from the facts file. */
export const SITE_NAME = fund.shortName

export const SITE_TAGLINE = fund.name

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`

/** Social card image, 1200x630, relative to the site root. */
export const SITE_OG_IMAGE = '/og.png'

export const titleFor = (docTitle?: string | null): string =>
  !docTitle ? SITE_TITLE : docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
