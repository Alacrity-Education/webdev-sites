import type { Lang } from './i18n'

export type Bi = Record<Lang, string>
export type Action = { label: string; href: string }
export type Media = { id: number; alt: string; altEn: string; url: string; width: number; height: number }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: the caption under the drawn test chamber, and where it leads. */
  chamber?: Action
  /** Inner pages: up to three small photos beside the title. */
  photos?: Media[]
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  /** The same in both languages: it links a page with its translation. */
  key: string
  /** Last part of the address; "home" is the front page of its language. */
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** content/globals/firm.json */
export type Firm = {
  name: string
  legal: string
  registration: string
  official: { url: string; label: string }
  email: string
  /** The main number, shown in the header and beside every request for a quote. */
  phone: string
  places: { key: string; title: Bi; address: Bi; mapQuery: string; email: string; phones: { label: Bi; number: string }[] }[]
}

/** content/globals/products.json: which tests exist for which products. */
export type Products = {
  services: { key: string; label: Bi; href: Bi }[]
  rows: { label: Bi; services: string[] }[]
}
