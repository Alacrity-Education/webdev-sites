/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Salis Spa Hotel'

export const SITE_TAGLINE = 'Hotel de 4 stele cu spa și restaurant în Turda, la 300 m de intrarea în Salina Turda'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME}, Turda`

/** Social card image, 1200x630. */
export const SITE_OG_IMAGE = '/og.jpg'

/** Titles a page: `Its title | Salis Spa Hotel`. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
