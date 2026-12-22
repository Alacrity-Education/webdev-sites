/** Numele și descrierea implicită a site-ului, folosite în titluri și în Open Graph. */
export const SITE_NAME = 'Muzeele din Fălticeni'
export const SITE_TAGLINE = 'Ion Irimescu, Casa Sadoveanu, Galeria Oamenilor de Seamă și Muzeul Apelor'
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`
export const SITE_OG_IMAGE = '/og.png'

export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
