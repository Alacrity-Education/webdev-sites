/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Monteoru Resort & Spa'

export const SITE_TAGLINE = 'Hoteluri, bază de tratament și ștrand cu apă sărată la Sărata Monteoru, județul Buzău'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME}, Sărata Monteoru`

/** Social card image, 1200x630: the treatment centre and the resort's logo. */
export const SITE_OG_IMAGE = '/og.jpg'

/** Titles a page: `Its title | Monteoru Resort & Spa`. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
