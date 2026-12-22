/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'APCPR'

export const SITE_TAGLINE =
  'Asociația Producătorilor de Carne de Porc din România: știri, membri, aderare, evenimente'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = 'APCPR – Asociația Producătorilor de Carne de Porc din România'

/** Social card image, 1200x630: a worker among pigs in a barn. */
export const SITE_OG_IMAGE = '/og.jpg'

/** Titles a page: `Its title | site name`. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
