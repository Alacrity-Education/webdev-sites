/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Transilvania Golf Club'

export const SITE_TAGLINE = 'Club de golf nonprofit în Sânpaul, județul Cluj: teren, inițiere, tarife și turnee'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME}, Sânpaul, județul Cluj`

/** Social card image, 1200x630: the green with the yellow flag and the club's logo. */
export const SITE_OG_IMAGE = '/og.jpg'

/** Titles a page: `Its title | Transilvania Golf Club`. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
