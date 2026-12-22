/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Fundația Sfânta Irina'

export const SITE_TAGLINE = 'Centru de îngrijiri paliative pentru bolnavii de cancer, în Voluntari, județul Ilfov'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME}, Voluntari`

/** Social card image, 1200x630: the logo on white. */
export const SITE_OG_IMAGE = '/og.png'

/** Titles a page: `Its title | Fundația Sfânta Irina`. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
