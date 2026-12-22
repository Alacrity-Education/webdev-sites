/** Site-wide metadata defaults; generateMeta and mergeOpenGraph read them. */

export const SITE_NAME = 'GAL Valea Siretului de Sus'

export const SITE_TAGLINE =
  'Grupul de Acțiune Locală Valea Siretului de Sus finanțează proiecte în orașul Liteni, județul Suceava, și în 13 comune din județul Botoșani'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = 'GAL Valea Siretului de Sus: fonduri europene pentru 14 localități'

/** Social card image (1200x630), relative to the site root. */
export const SITE_OG_IMAGE = '/og.jpg'

/** Titles a page: `Titlul | GAL Valea Siretului de Sus`, unless the title carries the name already. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
