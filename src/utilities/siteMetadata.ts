/** Site-wide metadata defaults. */
export const SITE_NAME = 'ADI Eco-Metropolitan Cluj'

export const SITE_TAGLINE = 'Gestionarea deșeurilor în județul Cluj'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME}: gestionarea deșeurilor în județul Cluj`

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og.jpg'

/** `Its Title | ADI Eco-Metropolitan Cluj`, unless the title already names the site. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.toLowerCase().includes(SITE_NAME.toLowerCase()) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
