import type { Lang } from './i18n'

export type Action = { label: string; href: string }
export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: the panorama of Sibiu on the red field. */
  skyline?: boolean
  photo?: Media
  /** Alternative text of the photo on English and German pages. */
  photoAlt?: string
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  /** The same in every language: it links a page with its translations. */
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
  tagline: string
  official: { url: string; label: string }
  phone: string
  fax: string
  email: string
  address: Record<Lang, string>
  /** The firm's own legal and data protection page. */
  legalPage: Record<Lang, string>
  map: string
  taxId: string
  register: string
}
