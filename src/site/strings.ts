import type { Lang } from '@/types'

export const SITE_NAME = 'Nervia'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://nervia.ro/'

/** "home" → "/", "despre" → "/despre" */
export const addressOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)
/** "0264 46 26 64" → "tel:+40264462664" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** The number as shown: with the country code on the Spanish page. */
export const shown = (phone: string, lang: Lang) => (lang === 'es' ? `+4${phone[0]} ${phone.slice(1)}` : phone)
/** Keeps a phone number, "nr. 15" and "14 m²" on one line. */
export const tight = (s: string) =>
  s
    .replace(/Cluj-Napoca/g, 'Cluj-\u2060Napoca')
    .replace(/(\d) (?=\d{3}\b|\d{2}\b)/g, '$1\u00a0')
    .replace(/(?<![\p{L}\d])(nr\.|Str\.|DN|DC|DJ|HCL|Lotul) (?=[\p{L}\d])/gu, '$1\u00a0')
    .replace(/mil\. €/g, 'mil.\u00a0€')
    .replace(/(\d) (?=(m²|m|km|ha|kV|€|€\/m²|mil\.)(?![\p{L}\d]))/gu, '$1\u00a0')

/** 15938 → "15 938", 314929.8 → "314 929,80" */
export const num = (n: number) => {
  const [whole, part] = (Number.isInteger(n) ? String(n) : n.toFixed(2)).split('.') as [string, string?]
  return whole.replace(/\B(?=(\d{3})+$)/g, '\u00a0') + (part ? `,${part}` : '')
}

/** Words the components add around the content. */
export const T = {
  ro: {
    start: 'Nervia, pagina de început', call: 'Sunați ', skip: 'Sari la conținut', elsewhere: ' (pe alt site)', pages: 'Pagini', address: 'Adresă', phone: 'Telefon',
    list: 'Terenuri de vânzare', use: 'Destinație', area: 'Suprafață', price: 'Preț', ask: 'Preț la telefon', total: 'Total', county: 'județul',
    industrial: 'Industrial și logistic', residential: 'Rezidențial', scale: 'Pătratele roșii arată suprafețele la aceeași scară.',
    plots: (n: number) => (n === 1 ? '1 teren' : `${n} terenuri`), map: 'Harta județelor cu terenuri de vânzare', find: 'Căutați adresa pe hartă',
  },
  es: {
    start: 'Nervia, inicio', call: 'Llamar ', skip: 'Ir al contenido', elsewhere: ' (en otro sitio)', pages: 'Páginas', address: 'Dirección', phone: 'Teléfono',
    list: 'Terrenos en venta', use: 'Uso', area: 'Superficie', price: 'Precio', ask: 'Precio por teléfono', total: 'Total', county: 'distrito de',
    industrial: 'Industrial y logístico', residential: 'Residencial', scale: 'Los cuadrados rojos muestran las superficies a la misma escala.',
    plots: (n: number) => (n === 1 ? '1 terreno' : `${n} terrenos`), map: 'Mapa de los distritos con terrenos en venta', find: 'Buscar la dirección en el mapa',
  },
} satisfies Record<Lang, unknown>
