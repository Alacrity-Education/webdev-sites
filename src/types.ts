import type { Kind, Lang } from './i18n'

export type Action = { label: string; href: string }
export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: the photo fills the first screen, with the text on a white panel over it. */
  front?: boolean
  photo?: Media
  caption?: string
  /** Alternative text of the photo on English pages. */
  photoAlt?: string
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
  phone: string
  fax: string
  email: string
  address: Record<Lang, string>
  /** What the map search is asked for. */
  mapQuery: string
  register: string
  taxId: string
  social: Action[]
}

type Words = Record<Lang, string>
/** content/globals/projects.json, newest first. `end` is the last year, 0 when only a duration is published. */
export type Project = {
  id: string
  kind: Kind
  end: number
  /** Shown in a section of its own (block `project`), not among the finished projects. */
  apart?: boolean
  /** Address of the project on the firm's own site. */
  path: string
  /** The same page in English, where the firm has one with the same data. */
  pathEn?: string
  title: Words
  client: Words
  period: Words
  text: Words
  partners?: string
  funding?: Words
  value?: Words
}
