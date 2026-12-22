/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Muzeul Județean de Istorie și Arheologie Maramureș'

export const SITE_TAGLINE = 'program, expoziții, case memoriale și publicații'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME}: ${SITE_TAGLINE}`

/** Social card image, relative to the site root. */
export const SITE_OG_IMAGE = '/og.jpg'

/** `Titlul paginii | Muzeul Județean …`, without doubling the name. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
