/** Site-wide metadata and the school's contact details, as published on its own website. */
export const SITE_NAME = 'Școala de șoferi HENIU Bistrița'

export const SITE_TAGLINE =
  'Școală de șoferi în Autogara Bistrița: cursuri pentru categoriile B, C, CE și D, acte necesare și vizită medicală gratuită pentru cursanți.'

/** Used where there is no document of its own to name. */
export const SITE_TITLE = SITE_NAME

/** Social card image, relative to the site root (1200x630). */
export const SITE_OG_IMAGE = '/og-heniu.jpg'

export const OFFICIAL_SITE = 'https://www.heniu.ro/'

export const CONTACT = {
  company: 'S.C. HENIU S.A.',
  address: ['Str. Rodnei nr.\u00a01A', 'Autogara Bistrița'],
  phone: '0263\u00a0234\u00a0243',
  tel: 'tel:+40263234243',
  email: 'contact@heniu.ro',
  hours: 'Luni–vineri, 08:00–18:00',
  /** A search for the address, not a confirmed point. */
  map: 'https://www.openstreetmap.org/search?query=Strada%20Rodnei%201A%2C%20Bistri%C8%9Ba',
}

export const titleFor = (docTitle?: string | null): string =>
  docTitle ? `${docTitle.replace(/\u2060/g, '')} | ${SITE_NAME}` : SITE_TITLE
