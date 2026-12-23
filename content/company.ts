import type { Lang } from '@/site/lang'

/** Contacts as published on the company's own website, read on 23 December 2026. */
export const OFFICIAL = 'https://manolo.ro/'
export const official = (path: string) => encodeURI(OFFICIAL + path)
export const officialForm = (lang: Lang) => `${OFFICIAL}index.php?lang=${lang}#contact`

export const LEGAL = 'SC MANOLO SRL'
export const REG = 'J02/1327/1994'
export const CIF = 'RO6527701'
export const GEO = '46.173783,21.371196'
export const MAP = `https://www.google.com/maps/search/?api=1&query=${GEO}`
export const VIC = 'https://www.carroceriasvic.com/'
export const OFFER_2013 = official('pdf/oferta.pdf')

export const EMAIL = 'office@manolo.ro'
/** National format; the English pages show +40. */
export const PHONE = '0257 279 542'

export type Desk = 'transport' | 'service' | 'parts'
export const desks: Record<Desk, { name?: string; phone: string; email: string }> = {
  transport: { name: 'Ursa Ovidiu', phone: '0721 328 757', email: 'transport@manolo.ro' },
  service: { name: 'Vlaic Marius', phone: '0729 039 048', email: 'marius@manolo.ro' },
  parts: { phone: '0723 382 195', email: 'vanzari@manolo.ro' },
}
export const RECEPTION = { name: 'Giurgiu Marius', phone: '0729 155 467', email: 'giurgiu.marius@manolo.ro' }
