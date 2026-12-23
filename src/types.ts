import type { Lang } from './i18n'

export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; /** Front page only. */ drawing?: boolean }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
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
  /** General numbers. The first one is also shown in the header. */
  phones: string[]
  /** The four numbers published for the extinguisher workshop. */
  workshop: string[]
  fax: string
  email: string
  address: { street: string; town: string }
}

/** content/media/*.json */
export type Media = { id: number; alt: string; url: string; width: number; height: number }
