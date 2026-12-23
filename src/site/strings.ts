export const SITE_NAME = 'Hermes Contact Baia Mare'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://www.hermescontact.ro/'

/** "home" → "/", "contact" → "/contact" */
export const addressOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
/** "0262 226 214" → "tel:+40262226214" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** Keeps a phone number, "nr. 16", "30 mp" and a date on one line. */
export const tight = (s: string) =>
  s
    .replace(/Contact SA/g, 'Contact\u00a0SA')
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
    .replace(/(?<![\p{L}])(nr\.|Bd\.|etajul|Etajul|apartamentul|Apartamentul|camera) (?=[\p{L}\d])/gu, '$1\u00a0')
    .replace(/(\d) (?=(mp|lei|de lei|ani|de ani|camere|etaje|de locuri|ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)(?![\p{L}\d]))/gu, '$1\u00a0')
