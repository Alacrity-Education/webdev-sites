export const SITE_NAME = 'Highstreet'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://www.highstreet.ro/'

/** "home" → "/", "cariere" → "/cariere" */
export const addressOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
/** "0755 11 66 56" → "tel:+40755116656" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** Keeps a phone number, "nr. 3" and "etaj 9" on one line. */
export const tight = (s: string) =>
  s
    .replace(/(\d) (?=\d{3}\b|\d{2}\b)/g, '$1 ')
    .replace(/\b(nr\.|Șos\.|Str\.|sector|sectorul|etaj|etajul) (?=[\p{L}\d])/gu, '$1 ')
