export const SITE_NAME = 'Imobiliar Expert Grup'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The agency's own website: photos and the full page of each offer. */
export const SOURCE = 'https://www.imobiliarexpert.ro/'

/** "home" → "/", "contact" → "/contact" */
export const addressOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
/** "0742 035 555" → "tel:+40742035555" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** Keeps a phone number, "nr. 12", "155 m²" and "850 €" on one line. */
export const tight = (s: string) =>
  s
    .replace(/(\d) (?=\d{3}\b|\d{2}\b)/g, '$1\u00a0')
    .replace(/\b(nr\.|Bd\.|Str\.|sector|etaj) (?=[\p{L}\d])/gu, '$1\u00a0')
    .replace(/(\d) (?=(m²|m|€|camere)(?![\p{L}\d]))/gu, '$1\u00a0')

/** 83 → "83 de oferte", 15 → "15 oferte", 1 → "o ofertă" */
export const offers = (n: number) => (n === 1 ? 'o ofertă' : `${n.toLocaleString('ro-RO')}${n % 100 > 0 && n % 100 < 20 ? '' : ' de'} oferte`)
/** "2026-12-23" → "23 decembrie 2026" */
const MONTHS = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie']
export const day = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number) as [number, number, number]
  return `${d}\u00a0${MONTHS[m - 1]} ${y}`
}
