/** Names used in page titles and share cards. */
export const SITE_NAME = 'Muzeul de Artă Vizuală Galați'
export const SITE_TAGLINE = 'artă românească modernă și contemporană'
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`
/** Share card image, relative to the site root. */
export const SITE_OG_IMAGE = '/images/distribuire.jpg'

export const titleFor = (title?: string | null): string =>
  !title ? SITE_TITLE : title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`
