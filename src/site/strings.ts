export const SITE_NAME = 'Sun Terminal'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://sunterminal.ro/'

/** "home" → "/", "licenta" → "/licenta" */
export const addressOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
/** "021 230 56 68" → "tel:+40212305668" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** Keeps a phone number, a figure with its unit, a model name and "nr. 3" on one line. */
export const tight = (s: string) =>
  s
    .replace(/\b(\d{3}) (\d{3}) (\d{2}) (\d{2})\b/g, '$1\u00a0$2\u00a0$3\u00a0$4')
    .replace(/(\d) (?=(MWp|MWh|Wp|kV|ha|N|E)\b)/g, '$1\u00a0')
    .replace('500HE-11', '500HE-\u206011')
    .replace(/\b(nr\.|Str\.|Sector) (?=[\p{L}\d])/gu, '$1\u00a0')
