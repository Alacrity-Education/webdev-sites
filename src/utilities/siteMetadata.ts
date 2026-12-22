/** Site-wide metadata defaults. */

export const SITE_NAME = 'Casa Municipală de Cultură Rădăuți'

export const SITE_TAGLINE = 'Concerte, teatru, folclor și cursuri la Rădăuți'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, 1200x630: the hall. */
export const SITE_OG_IMAGE = '/og.jpg'

/** Titles a page with a shorter name than SITE_NAME, which search results would cut. */
export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle} | Casa de Cultură Rădăuți` : SITE_TITLE
