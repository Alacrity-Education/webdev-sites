export const SITE_NAME = 'Luceafărul Shopping Center'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'http://luceafarul.ro/'

/** "home" → "/", "magazine" → "/magazine" */
export const addressOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
/** "0234 511 923" → "tel:+40234511923" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** Keeps a phone number, "nr. 3" and "1.500 m²" on one line. */
export const tight = (s: string) =>
  s
    .replace(/(\d) (?=\d{3}\b|\d{2}\b)/g, '$1\u00a0')
    .replace(/\b(nr\.|str\.|etajul|etajele) (?=[\p{L}\d])/giu, '$1\u00a0')
    .replace(/(\d) (?=(m²|lei|ianuarie|martie|aprilie|iunie|august|octombrie|noiembrie)(?![\p{L}\d]))/gu, '$1\u00a0')
