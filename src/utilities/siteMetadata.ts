/** Site-wide metadata defaults; generateMeta and mergeOpenGraph read them. */

export const SITE_NAME = 'GAL Siret-Moldova'

export const SITE_TAGLINE =
  'Asociația Grupul de Acțiune Locală Siret-Moldova: finanțări pentru șapte comune din județul Iași'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = 'GAL Siret-Moldova: finanțări pentru șapte comune din județul Iași'

/** Social card image (1200x630), relative to the site root. */
export const SITE_OG_IMAGE = '/og.png'

/** Titles a page: `Titlul | GAL Siret-Moldova`, unless the title carries the name already. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
