/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'CJCA Giurgiu'

export const SITE_FULL_NAME = 'Centrul Județean de Cultură și Artă „Eugenia Popescu-Judetz” Giurgiu'

export const SITE_TAGLINE = 'festivaluri, tradiții vlăscene și Școala Populară de Arte'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME}: ${SITE_TAGLINE}`

/** Social card image, 1200x630, relative to the site root. */
export const SITE_OG_IMAGE = '/og.jpg'

export const titleFor = (docTitle?: string | null): string =>
  !docTitle ? SITE_TITLE : docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
