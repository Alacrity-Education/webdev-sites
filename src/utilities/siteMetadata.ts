/** Site-wide metadata defaults, in one module so the name is written once. */
export const SITE_NAME = 'Grădinița Așchiuță'

export const SITE_TAGLINE = 'Grădiniță în Pitești din 2008, cu program scurt sau prelungit și afterschool'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_NAME}, Pitești`

/** Social card image, 1200x630: the stage decoration and the logo. */
export const SITE_OG_IMAGE = '/og.png'

/** Titles a page: `Its title | Grădinița Așchiuță`. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
