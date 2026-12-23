export const LANGS = ['ro', 'it', 'fr', 'en'] as const
export type Lang = (typeof LANGS)[number]

export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; /** Front page only: what the colours on the map mean. */ map?: MapText }
export type MapText = { alt: string; labels: Record<'be' | 'fr' | 'it' | 'si' | 'oradea', string>; legend: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  /** The same in every language: the language switch leads to the page with this key. */
  key: string
  /** Address after the language, empty for the front page. */
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** content/globals/firm.json: facts that are the same in every language. */
export type Firm = {
  name: string
  legal: string
  official: { url: string; label: string }
  /** The first one is also shown above the menu. */
  phones: string[]
  fax: string
  email: string
  street: string
  town: string
  register: string
  taxId: string
}

/** content/globals/<lang>.json: menu and short texts of the interface. */
export type Strings = {
  menu: Action[]
  cta: Action
  nav: string
  open: string
  close: string
  external: string
  languages: string
  skip: string
  home: string
  pages: string
  links: string
  usefulLinks: Action[]
  county: string
  /** Printed before a Romanian number in place of its first 0. */
  dial: string
  phone: string
  fax: string
  email: string
  address: string
  map: string
  company: string
  register: string
  taxId: string
  missing: string
  notice: string
}

/** content/media/*.json */
export type Media = { id: number; alt: string; url: string; width: number; height: number }
