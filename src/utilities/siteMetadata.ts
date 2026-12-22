/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'FRPS'

export const SITE_FULL_NAME = 'Federația Română de Pescuit Sportiv'

export const SITE_TAGLINE = SITE_FULL_NAME

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_FULL_NAME} (${SITE_NAME})`

/** Social card image, 1200x630: the emblem and the name. */
export const SITE_OG_IMAGE = '/og.png'

/** Titles a page: `Its title | FRPS`. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
