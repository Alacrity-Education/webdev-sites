export const SITE_NAME = 'Ambient Intermed'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

/** "home" → "/", "contact" → "/contact" */
export const addressOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
/** "0732 522 222" → "tel:+40732522222" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** Keeps a phone number, "nr. 12", "155 m²" and "850 €" on one line. */
export const tight = (s: string) =>
  s
    .replace(/(\d) (?=\d{3}\b|\d{2}\b)/g, '$1\u00a0')
    .replace(/\b(nr\.|ap\.|sc\.|bl\.|TD) (?=[\p{L}\d])/gu, '$1\u00a0')
    .replace(/(\d) (?=(m²|m|cm|lei|€|camere)(?![\p{L}\d]))/gu, '$1\u00a0')
