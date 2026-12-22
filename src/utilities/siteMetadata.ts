/**
 * Site-wide metadata defaults.
 *
 * Kept in one module because the same name previously appeared as a literal in
 * six places — the SEO plugin, the OG defaults, generateMeta and three page
 * titles — which is how they drifted out of sync in the first place.
 */

export const SITE_NAME = 'Casa de Cultură a Municipiului Tecuci'

export const SITE_TAGLINE = 'Festivaluri, cursuri, ateliere și revista Tecuciul literar-artistic'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, 1200x630: the Costache Conachi festival on stage. */
export const SITE_OG_IMAGE = '/og.jpg'

/**
 * Titles a page. A document gets `Its Title | site name` rather than
 * the full tagline appended, which would run past what search results show.
 */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  // Titles may carry the name already; appending it again doubles it.
  return docTitle.toLowerCase().includes(SITE_NAME.toLowerCase())
    ? docTitle
    : `${docTitle} | ${SITE_NAME}`
}
