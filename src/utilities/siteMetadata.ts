/** Site-wide metadata defaults; generateMeta and mergeOpenGraph read them. */

export const SITE_NAME = 'GAL Câmpia Brăilei'

export const SITE_TAGLINE =
  'Finanțări nerambursabile LEADER pentru Viziru, Unirea, Bordei Verde, Zăvoaia, Dudești și Însurăței'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = 'GAL Câmpia Brăilei: apeluri, ghiduri și formulare'

/** Social card image (1200x630), relative to the site root. */
export const SITE_OG_IMAGE = '/og.jpg'

/** Titles a page: `Titlul | GAL Câmpia Brăilei`, unless the title carries the name already. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
