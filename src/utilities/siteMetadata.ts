/**
 * Site-wide metadata defaults.
 *
 * Kept in one module because the same name previously appeared as a literal in
 * six places — the SEO plugin, the OG defaults, generateMeta and three page
 * titles — which is how they drifted out of sync in the first place.
 */

export const SITE_NAME = 'Muzeul Istoriei, Culturii și Spiritualității Creștine de la Dunărea de Jos'

/** The museum's name for itself in running text; the full name is too long for tab titles. */
export const SITE_SHORT = 'Muzeul eparhial din Galați'

export const SITE_TAGLINE = 'Palatul Episcopal, Galați'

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
  return docTitle.toLowerCase().includes(SITE_SHORT.toLowerCase())
    ? docTitle
    : `${docTitle} | ${SITE_SHORT}`
}
