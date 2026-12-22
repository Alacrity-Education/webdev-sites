/**
 * Site-wide metadata defaults.
 *
 * Kept in one module because the same name previously appeared as a literal in
 * six places — the SEO plugin, the OG defaults, generateMeta and three page
 * titles — which is how they drifted out of sync in the first place.
 */

export const SITE_NAME = 'CCS Iași'

export const SITE_TAGLINE = 'Casa de Cultură a Studenților din Iași: cluburi, evenimente și săli'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = 'Casa de Cultură a Studenților Iași: cluburi, evenimente, săli'

/**
 * Social card image (1200x630), relative to the site root.
 */
export const SITE_OG_IMAGE = '/og.jpg'

/**
 * Titles a page. A document gets `Titlul | CCS Iași` rather than
 * the full tagline appended, which would run past what search results show.
 */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  // SEO titles written in the CMS often carry the brand already
  // or spell out the institution's name; appending it again doubles it.
  return /CCS Iași|Casa de Cultură a Studenților/.test(docTitle)
    ? docTitle
    : `${docTitle} | ${SITE_NAME}`
}
