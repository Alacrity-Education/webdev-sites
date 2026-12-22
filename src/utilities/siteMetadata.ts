/** Site-wide metadata defaults. */
export const SITE_NAME = 'Ansamblul Artistic „Ciprian Porumbescu” Suceava'

export const SITE_TAGLINE =
  'Cântec și joc popular din Bucovina: orchestra, baletul și teatrul de păpuși, înregistrări și fotografii.'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME} | Cântec și joc din Bucovina`

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og.jpg'

/** The ensemble's own website. */
export const OFFICIAL_SITE = 'https://ansamblulciprianporumbescu.ro'

export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle} | Ansamblul „Ciprian Porumbescu” Suceava` : SITE_TITLE
