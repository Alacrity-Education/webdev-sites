/**
 * Site-wide metadata defaults.
 *
 * Kept in one module because the same name previously appeared as a literal in
 * six places — the SEO plugin, the OG defaults, generateMeta and three page
 * titles — which is how they drifted out of sync in the first place.
 */

export const SITE_NAME = 'Muzeul Național al Carpaților Răsăriteni'

export const SITE_TAGLINE = 'arheologie, etnografie și memorie locală în Covasna și Harghita'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`

/** Social card image, relative to the site root. */
export const SITE_OG_IMAGE = '/images/social.webp'

/**
 * Titles a page. A document gets `Its Title | site name` rather than
 * the full tagline appended, which would run past what search results show.
 */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  // SEO titles written in the CMS often carry the brand already
  // ("About Us | site name"); appending it again doubles it.
  return docTitle.toLowerCase().includes(SITE_NAME.toLowerCase())
    ? docTitle
    : `${docTitle} | ${SITE_NAME}`
}
