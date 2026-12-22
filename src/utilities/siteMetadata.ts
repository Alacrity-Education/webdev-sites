/** Site-wide metadata defaults. */
export const SITE_NAME = 'Ordinul Cavalerilor de Mediaș'

export const SITE_TAGLINE =
  'Asociație din Mediaș pasionată de istoria evului mediu din Transilvania: spectacole, reconstituire istorică și Straja Cetății.'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME} | Spectacole și reconstituire medievală`

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og.jpg'

/** The association's own website. */
export const OFFICIAL_SITE = 'https://www.ordinulcavalerilordemedias.ro/'

export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle} | ${SITE_NAME}` : SITE_TITLE
