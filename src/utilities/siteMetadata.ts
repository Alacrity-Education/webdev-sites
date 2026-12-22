/** Site-wide metadata defaults; generateMeta and mergeOpenGraph read them. */

export const SITE_NAME = 'FLAG Dobrogea Sud'

export const SITE_TAGLINE =
  'Asociația Grup Local Dobrogea Sud: apeluri, ghiduri și rezultate pentru zona pescărească din sudul județului Constanța'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = 'FLAG Dobrogea Sud: fonduri europene pentru zona pescărească'

/** Social card image (1200x630), relative to the site root. */
export const SITE_OG_IMAGE = '/og.png'

/** Titles a page: `Titlul | FLAG Dobrogea Sud`, unless the title carries the name already. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
