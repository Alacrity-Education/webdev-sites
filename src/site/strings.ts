export const SITE_NAME = 'Indus Timișoara'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://indus.ro/'

/** "home" → "/", "contact" → "/contact" */
export const addressOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
/** "0256 293 123" → "tel:+40256293123" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** Keeps a phone number, "nr. 215" and "6 m" on one line. */
export const tight = (s: string) =>
  s
    .replace(/(\d) (?=\d{3}\b|\d{2}\b)/g, '$1 ')
    .replace(/\b(nr\.|Calea|strada) (?=[\p{L}\d])/gu, '$1 ')
    .replace(/(\d) (?=(m²|m|km)(?![\p{L}\d]))/gu, '$1 ')
