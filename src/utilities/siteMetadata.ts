/** Site-wide metadata defaults, imported by src/site/meta.ts and the unused template helpers. */
export const SITE_NAME = 'Muzeul de Istorie „Paul Păltănea” Galați'

export const SITE_TAGLINE = 'secții, expoziții, colecții, program și bilete'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, relative to the site root. */
export const SITE_OG_IMAGE = '/og.jpg'

export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes('Paul Păltănea') ? docTitle : `${docTitle} | ${SITE_NAME}`
}
