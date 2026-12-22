/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Cabana Repaș'

export const SITE_TAGLINE = 'Cabană la 1252 m, lângă pârtia de schi Aluniș, la 8 km de stațiunea Sovata'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME}, Sovata`

/** Social card image, 1200x630: the lodge and its logo. */
export const SITE_OG_IMAGE = '/og.png'

/** Titles a page: `Its title | Cabana Repaș`. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
