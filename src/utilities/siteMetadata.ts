/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Muzeul Memorial „Octavian Goga”'

export const SITE_TAGLINE = 'Ciucea, județul Cluj'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME}, ${SITE_TAGLINE}`

export const SITE_DESCRIPTION =
  'Casa memorială a poetului Octavian Goga de la Ciucea: Castelul, Casa Albă, Casa Ady Endre, Mausoleul și biserica de lemn din Galpâia.'

/** Social card image, 1200x630, relative to the site root. */
export const SITE_OG_IMAGE = '/og.jpg'

/** `Titlul paginii | Muzeul Memorial „Octavian Goga”`, without doubling the name. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
