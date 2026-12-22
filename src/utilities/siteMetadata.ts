/** Site-wide metadata defaults. */

export const SITE_NAME = 'Casa Municipală de Cultură „Mihail Sadoveanu” Pașcani'

export const SITE_TAGLINE = 'Spectacole, expoziții, festivaluri și ansambluri în centrul municipiului Pașcani'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, 1200x630: the building. */
export const SITE_OG_IMAGE = '/og.jpg'

/** Titles a page with a shorter name than SITE_NAME, which search results would cut. */
export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle} | Casa de Cultură Pașcani` : SITE_TITLE
