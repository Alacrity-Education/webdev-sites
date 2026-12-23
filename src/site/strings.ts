export const SITE_NAME = 'Palcom International'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://palcominternational.ro/'

/** "home" → "/", "contact" → "/contact" */
export const addressOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
/** "0237 223 400" → "tel:+40237223400" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** Keeps a phone number, "nr. 45", "620023 Focșani" and "20 de tone" on one line. */
export const tight = (s: string) =>
  s
    .replace(/(\d) (?=\d{3}\b)/g, '$1 ')
    .replace(/\b(nr\.|Str\.) (?=[\p{L}\d])/gu, '$1 ')
    .replace(/\b(\d{6}) (?=\p{Lu})/gu, '$1\u00a0')
    .replace(/20 de tone/g, '20 de tone')
