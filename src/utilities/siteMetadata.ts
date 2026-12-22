/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Fundația Serafim România'

export const SITE_TAGLINE =
  'Fundație din Roman care sprijină persoane cu dizabilități, vârstnici și familii defavorizate'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, 1200x630: volunteers beside a loaded truck. */
export const SITE_OG_IMAGE = '/og.jpg'

/** Titles a page: `Its title | site name`. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.toLowerCase().includes(SITE_NAME.toLowerCase())
    ? docTitle
    : `${docTitle} | ${SITE_NAME}`
}
