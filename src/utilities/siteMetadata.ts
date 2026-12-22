/** Site-wide metadata defaults. */

export const SITE_NAME = 'Școala Populară de Arte „Titel Popovici” Iași'

/** Appended to page titles, where the full name would run past what search results show. */
export const SITE_SHORT = 'Școala de Arte „Titel Popovici” Iași'

export const SITE_TAGLINE = 'Cursuri de muzică, teatru, dans, arte vizuale și foto-video la Iași'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, relative to the site root. */
export const SITE_OG_IMAGE = '/og.png'

/** The institution's own website; this one is a redesign proposal. */
export const OFFICIAL_SITE = 'https://scoaladearteiasi.ro/'

export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes('Titel Popovici') ? docTitle : `${docTitle} | ${SITE_SHORT}`
}
