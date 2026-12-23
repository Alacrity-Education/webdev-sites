export const SITE_NAME = 'Wolker Residence'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

/** "home" → "/", "contact" → "/contact" */
export const addressOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
/** "0743 223 358" → "tel:+40743223358" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** Keeps a phone number, "nr. 12" and "155 m²" on one line. */
export const tight = (s: string) =>
  s
    .replace(/(\d) (?=\d{3}\b|\d{2}\b)/g, '$1\u00a0')
    .replace(/\b(nr\.|Str\.) (?=[\p{L}\d])/gu, '$1\u00a0')
    .replace(/(\d) (?=(m²|m|km|euro|dormitoare)(?![\p{L}\d]))/gu, '$1\u00a0')
