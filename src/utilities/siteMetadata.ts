import chamber from '../../content/globals/chamber.json'

/** The names come from content/globals/chamber.json, so another chamber changes them there. */
export const SITE_NAME = chamber.shortName

export const SITE_FULL_NAME = chamber.name

export const SITE_TAGLINE = `${SITE_FULL_NAME}: birouri notariale, servicii, tarife și contact`

/** Used where there is no document of its own to name. */
export const SITE_TITLE = `${SITE_FULL_NAME}: birouri notariale, servicii, tarife`

/** Social card image, 1200x630: the two counties and the name. */
export const SITE_OG_IMAGE = '/og.png'

/** Titles a page: `Its title | CNP Suceava`. */
export const titleFor = (docTitle?: string | null): string => {
  if (!docTitle) return SITE_TITLE
  return docTitle.includes(SITE_NAME) || docTitle.includes(SITE_FULL_NAME) ? docTitle : `${docTitle} | ${SITE_NAME}`
}
