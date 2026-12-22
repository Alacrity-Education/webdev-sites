/** Site-wide metadata defaults. */

export const SITE_NAME = 'Școala Postliceală Hipocrate Constanța'

/** Appended to page titles. */
export const SITE_SHORT = 'Școala Postliceală Hipocrate'

export const SITE_TAGLINE = 'Școală sanitară postliceală particulară din Constanța: cinci calificări de asistent medical'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, relative to the site root. */
export const SITE_OG_IMAGE = '/og.png'

/** The institution's own website; this one is a redesign proposal. */
export const OFFICIAL_SITE = 'https://www.scoalapostlicealahipocrate.com/'

/** The secretariat, as the visitor reads it and as the phone dials it. */
export const PHONE = '0241 518 467'
export const PHONE_HREF = 'tel:+40241518467'

export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes('Hipocrate') ? docTitle : `${docTitle} | ${SITE_SHORT}`
}
