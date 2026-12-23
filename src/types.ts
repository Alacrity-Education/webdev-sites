import type { Lang } from './i18n'

export type Action = { label: string; href: string }
export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: the papers standing in the disc of the logo. */
  drawing?: boolean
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
  /** Privacy notice of the official site. */
  terms: Record<Lang, string>
  phone: string
  email: string
  address: Record<Lang, string[]>
  /** What the map search is asked for. */
  mapQuery: string
  register: string
  taxId: string
  /** Authorisation of the Chamber of Financial Auditors. */
  licence: Record<Lang, string>
  bank: Record<Lang, string>
  iban: string
}
