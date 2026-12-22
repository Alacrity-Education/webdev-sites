export const SITE_NAME = 'RAMS Business Park'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://ramsbusinesspark.ro/'

/** "home" → "/", "fitness" → "/fitness" */
export const addressOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
/** "021 255 36 45" → "tel:+40212553645" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** Keeps a phone number, "nr. 42" and "14 m²" on one line. */
export const tight = (s: string) =>
  s
    .replace(/(\d) (?=\d{3}\b|\d{2}\b)/g, '$1 ')
    .replace(/\b(nr\.|Șos\.|Str\.|sector|sectorul|Etaj|etajul) (?=[\p{L}\d])/gu, '$1 ')
    .replace(/(\d) (?=(m²|m|lei|camere|minute|kW)(?![\p{L}\d]))/gu, '$1 ')
