export const SITE_NAME = 'Prodcomplex SA'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://prodcomplex.ro/'

/** "home" → "/", "agrement" → "/agrement" */
export const addressOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
/** "0265 253 107" → "tel:+40265253107" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** Keeps a phone number, "nr. 177" and the postal code with its town on one line. */
export const tight = (s: string) =>
  s
    .replace(/(\d) (?=\d{3}\b)/g, '$1\u00a0')
    .replace(/(\d{6}) (?=\p{Lu})/gu, '$1\u00a0')
    .replace(/\b(nr\.|Str\.) (?=[\p{L}\d])/gu, '$1\u00a0')
