/** The firm's products, from content/globals/catalog.json. */
import type { Media } from '@/types'
import { getGlobal } from './site'

export type Size = {
  /** Number of the product's page in the firm's shop. */
  id: number
  qty: string
  price: number
  promo?: number
  out?: boolean
  /** Photo of this pack, if the firm has one. */
  image?: Media
}
export type Product = {
  id: string
  category: string
  plant?: string
  name: string
  /** Colour of the frame on the firm's label for this plant. */
  colour: string
  text?: string
  warning?: string
  image?: Media
  sizes: Size[]
}
export type Plant = { id: string; name: string; colour: string }
export type Catalog = { shop: string; plants: Plant[]; products: Product[] }

export const getCatalog = () => getGlobal<Catalog>('catalog')

/** What each category is called on a plant's row, and in lists. */
export const FORM: Record<string, string> = {
  'uleiuri-presate-la-rece': 'ulei',
  'fainuri-din-seminte': 'făină',
  'unturi-vegetale': 'unt',
  otet: 'oțet',
}

export const productHref = (p: Product) => `/${p.category}#${p.id}`
