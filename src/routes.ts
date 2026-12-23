import type { Lang, PageKey } from './types'

/** Every page of the site, in menu order, with its address in both languages. */
export const ROUTES: Record<PageKey, Record<Lang, string>> = {
  home: { ro: '/', en: '/en' },
  tables: { ro: '/mese-si-scaune', en: '/en/tables-and-chairs' },
  fireplaces: { ro: '/seminee', en: '/en/fireplaces' },
  beds: { ro: '/paturi', en: '/en/beds' },
  toys: { ro: '/jucarii', en: '/en/toys' },
  other: { ro: '/alte-produse', en: '/en/other-products' },
  order: { ro: '/mobilier-la-comanda', en: '/en/made-to-order-furniture' },
  contact: { ro: '/contacte', en: '/en/contacts' },
}
export const INNER = (Object.keys(ROUTES) as PageKey[]).filter((k) => k !== 'home')
export const slugOf = (key: PageKey, lang: Lang) => ROUTES[key][lang].split('/').pop()!
export const keyOf = (slug: string, lang: Lang) => INNER.find((k) => slugOf(k, lang) === slug)
