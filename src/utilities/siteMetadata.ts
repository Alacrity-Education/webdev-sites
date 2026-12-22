/** Site-wide metadata defaults. */

export const SITE_NAME = 'Liceul de Arte „Hariclea Darclée” Brăila'

export const SITE_TAGLINE = 'Muzică, arte plastice, arhitectură, arta actorului și coregrafie la Brăila'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, relative to the site root. */
export const SITE_OG_IMAGE = '/og.jpg'

/** The school's own website; this one is a redesign proposal. */
export const OFFICIAL_SITE = 'https://darclee.weebly.com'

export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes('Darclée') ? docTitle : `${docTitle} | ${SITE_NAME}`
}
