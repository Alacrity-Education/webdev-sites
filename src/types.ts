import type { PageKey } from '@/i18n'

/** Texts are already in one language here: src/data/site.ts picks it from {"en": …, "ro": …}. */
export type Drawing = { src: string; alt: string; width: number; height: number; caption?: string }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; drawing?: Drawing }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  key: PageKey
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** content/globals/company.json: every fact that belongs to the company as a whole. */
export type Company = {
  name: string
  legalName: string
  kind: string
  official: { url: string; label: string }
  /** When the official pages were last read. */
  checked: string
  contact: { phone: string; email: string; address: string[]; map: string }
}

/** content/globals/products.json, in the order of the company's own list. */
export type Product = { id: string; name: string; note?: string; drawing: string; alt: string }
export type Products = { items: Product[]; other: { title: string; text: string } }
