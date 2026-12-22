/** Numele și descrierea implicită a site-ului, folosite în titluri și în Open Graph. */
export const SITE_NAME = 'Complexul Muzeal Bistrița-Năsăud'
export const SITE_TAGLINE = 'Rețeaua muzeelor și caselor memoriale din județ'
export const SITE_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`
export const SITE_OG_IMAGE = '/og-herina.jpg'

export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
