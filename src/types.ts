import type { Lang } from './i18n'

export type Action = { label: string; href: string }
/** content/media/*.json. `altEn` is the text for English pages. */
export type Media = { id: number; alt: string; altEn?: string; url: string; width: number; height: number }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** The page above this one, shown over the title. */
  up?: Action
  /** Front page only. */
  photo?: Media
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
  official: { url: string; label: string }
  /** The first one is the general number, shown on every page. */
  phones: { number: string; what: Record<Lang, string> }[]
  fax: string
  email: string
  address: Record<Lang, { street: string; town: string }>
  mapQuery: string
  register: string
  taxId: string
}
