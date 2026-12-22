/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Centrul de Echitație Poiana Brașov'

export const SITE_TAGLINE = 'Plimbări călare, lecții în manej și cabane din lemn în Poiana Brașov'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, 1200x630: the mark and the name. */
export const SITE_OG_IMAGE = '/og.png'

/** Titles a page: `Its title | Centrul de Echitație Poiana Brașov`. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
