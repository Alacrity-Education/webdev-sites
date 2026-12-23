export const SITE_NAME = 'Comturist'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://comturist.ro/'

/** "home" → "/", "depozite" → "/depozite" */
export const addressOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
/** "021 315 05 97" → "tel:+40213150597" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** Keeps a phone number, "nr. 1" and "14 m²" on one line. */
export const tight = (s: string) =>
  s
    .replace(/(\d) (?=\d{3}\b|\d{2}\b)/g, '$1 ')
    .replace(/\b(nr\.|Șos\.|Str\.|bl\.|sc\.|I\.C\.|sector|sectorul|Etaj|etajul) (?=[\p{L}\d])/gu, '$1 ')
    .replace(/(\d) (?=(m²|m|lei|euro|de acțiuni)(?![\p{L}\d]))/gu, '$1 ')
