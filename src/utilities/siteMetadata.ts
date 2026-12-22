/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Societatea Astronomică Română de Meteori'
export const SITE_SHORT = 'SARM'
export const SITE_TAGLINE = 'tabere, expediții și educație prin astronomie'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME} (${SITE_SHORT})`

/** Social card image, 1200x630, relative to the site root. */
export const SITE_OG_IMAGE = '/og.png'

/** `Titlul paginii | SARM`, without doubling the name. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_SHORT) ? docTitle : `${docTitle} | ${SITE_SHORT}`
}
