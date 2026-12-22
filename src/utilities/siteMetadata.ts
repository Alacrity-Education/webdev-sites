/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Muzeul de Istorie Turda'

export const SITE_TAGLINE = 'program, bilete, expoziții și evenimente'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME}: ${SITE_TAGLINE}`

/** Social card image, 1200x630, relative to the site root. */
export const SITE_OG_IMAGE = '/og.jpg'

/** `Titlul paginii | Muzeul de Istorie Turda`, without doubling the name. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.toLowerCase().includes(SITE_NAME.toLowerCase()) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
