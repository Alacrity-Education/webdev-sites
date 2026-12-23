import categories from '../../content/categories.json'
import cups from '../../content/cups.json'
import products from '../../content/products.json'
import site from '../../content/site.json'

export type Lang = 'ro' | 'en'
export type Text = Record<Lang, string>
export type Flavour = Text & { img: string }
export type Product = {
  slug: string
  name: Text
  img: string
  grams: number
  ml: number
  pack: Record<Lang, string[]>
  flavours: Flavour[]
  maker?: string
}
export type Category = { key: string; name: Text; title: Text; lead: Text; alt: Text; w: number; h: number; items: Product[] }
export type Cup = Text & { name: string; img: string; check?: Text }

export { site }
export const CUPS = cups as Cup[]
/** The six forms, in the order of the firm's own menu, each with its products. */
export const CATEGORIES: Category[] = categories.map((c) => ({
  ...c,
  items: (products as { key: string; items: Product[] }[]).find((p) => p.key === c.key)!.items,
}))
export const PRODUCT_COUNT = CATEGORIES.reduce((n, c) => n + c.items.length, 0)
export const premiumTub = CATEGORIES.find((c) => c.key === 'premium')!.items.find((p) => p.slug === '4750-ml-premium')!

const EN_FORM: Record<string, string> = {
  bat: 'stick',
  cornet: 'cornet',
  caserola: 'casserole',
  vafa: 'waffle',
  sandwich: 'sandwich',
  premium: 'premium',
}

/** Every page once, with its address in each language, so the language switch leads to the same page. */
export const ROUTES: Record<string, Text> = {
  home: { ro: '/', en: '/en' },
  about: { ro: '/despre-noi', en: '/en/about-us' },
  products: { ro: '/produse', en: '/en/products' },
  ...Object.fromEntries(
    CATEGORIES.map((c) => [c.key, { ro: `/produse/${c.key}`, en: `/en/products/${EN_FORM[c.key]}` }]),
  ),
  horeca: { ro: '/horeca', en: '/en/horeca' },
  contact: { ro: '/contact', en: '/en/contact' },
}
export const PERSON_ID: Text = { ro: 'persoana-de-contact', en: 'contact-person' }
export const TABLE_ID: Text = { ro: 'tabel', en: 'table' }
export const href = (key: string, lang: Lang) => ROUTES[key][lang]
