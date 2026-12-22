/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Casa Românească'

export const SITE_TAGLINE =
  'Hotel de 4 stele și pensiune în Călimănești, cu piscină acoperită, piscină exterioară, cramă și terasă'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `Complex ${SITE_NAME}, Călimănești`

/** Social card image, 1200x630: the outdoor pool and the logo. */
export const SITE_OG_IMAGE = '/og.jpg'

/** Titles a page: `Its title | Casa Românească`. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
