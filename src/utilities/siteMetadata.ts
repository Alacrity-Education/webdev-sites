/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Asociația Heidenröslein'

export const SITE_TAGLINE = 'Proiecte sociale, educaționale, culturale și de mediu. Baia Mare, județul Maramureș'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME}, Baia Mare`

/** Social card image, 1200x630: the monogram and the name. */
export const SITE_OG_IMAGE = '/og.png'

/** Titles a page: `Its title | Asociația Heidenröslein`. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
