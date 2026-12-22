/** Site-wide metadata defaults. */
export const SITE_NAME = 'Palatul Copiilor Deva'

export const SITE_TAGLINE = 'Universul tuturor copiilor'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME}: universul tuturor copiilor`

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og.jpg'

/** `Its Title | Palatul Copiilor Deva`, unless the title already names the site. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.toLowerCase().includes(SITE_NAME.toLowerCase()) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
