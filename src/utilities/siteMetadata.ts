/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'CEJ Târgu Mureș'

export const SITE_FULL_NAME =
  'Camera Executorilor Judecătorești de pe lângă Curtea de Apel Târgu Mureș'

export const SITE_TAGLINE = SITE_FULL_NAME

/** Used where there is no document of its own to name. */
export const SITE_TITLE = 'Camera Executorilor Judecătorești Târgu Mureș'

/** Social card image, 1200x630: the map and the emblem. */
export const SITE_OG_IMAGE = '/og.png'

/** Titles a page: `Its title | CEJ Târgu Mureș`. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes('Târgu Mureș') ? docTitle : `${docTitle} | ${SITE_NAME}`
}
