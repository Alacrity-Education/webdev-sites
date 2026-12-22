/** Site-wide metadata defaults. */
export const SITE_NAME = 'Parcul Natural Comana'

export const SITE_TAGLINE = 'Respect pentru natură!'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og.jpg'

/** The park administration's own website. */
export const OFFICIAL_SITE = 'https://comanaparc.wixsite.com/parc-comana'

export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle} | ${SITE_NAME}` : SITE_TITLE
