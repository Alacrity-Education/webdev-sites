export const SITE_NAME = 'Maria Rosetti Tower'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://mariarosetti.ro/'

/** "021 212 30 29" → "tel:+40212123029" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** Keeps a phone number, "nr. 6" and "725,88 m²" on one line. */
export const tight = (s: string) =>
  s
    .replace(/(\d) (?=\d{3}\b|\d{2}\b)/g, '$1 ')
    .replace(/(?<!\p{L})(nr\.|No\.|Str\.|[Ss]ector|[Ee]tajul|[Ee]tajele|[Ff]loors?) (?=\d)/gu, '$1 ')
    .replace(/(\d) (?=(m²|kg|locuri|lifturi|spaces|lifts)(?![\p{L}\d]))/gu, '$1 ')
