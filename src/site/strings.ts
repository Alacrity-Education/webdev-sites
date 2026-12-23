export const SITE_NAME = 'Central Business Plaza'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://centralbusinessplaza.ro/'

/** "home" → "/", "birouri" → "/birouri" */
export const addressOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
/** "0747 980 391" → "tel:+40747980391" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** Keeps a phone number, "nr. 9" and "44,21 m²" on one line. */
export const tight = (s: string) =>
  s
    .replace(/(\d) cu (?=\d)/g, '$1\u00a0cu\u00a0')
    .replace(/Cluj-Napoca/g, 'Cluj-\u2060Napoca')
    .replace(/(\d) (?=\d{3}\b|\d{2}\b)/g, '$1\u00a0')
    .replace(/\b(nr\.|[Ss]tr\.|[Ee]taj|[Ee]tajul|[Ee]tajele|Ap\.|Birou) (?=[\p{L}\d])/gu, '$1\u00a0')
    .replace(/(\d) (?=(m²|camere|dormitoare|băi|etaje|lifturi|KB|MB)(?![\p{L}\d]))/gu, '$1\u00a0')
