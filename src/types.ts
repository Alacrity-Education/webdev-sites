import type { ToothKind } from '@/components/Tooth'

export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; /** Front page only: the row of teeth, one per service. */ teeth?: boolean }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** content/globals/clinic.json */
export type Clinic = {
  name: string
  kind: string
  city: string
  official: { url: string; label: string }
  /** One number in each entry; the first is the one on the call buttons. */
  phones: { number: string; kind: string }[]
  email: string
  address: { street: string; corner: string; town: string; map: string }
  hours: { days: string; time: string }
  facebook: string
}

/** content/globals/services.json: one tooth on the front page, one section on /servicii. */
export type Service = {
  id: string
  tooth: ToothKind
  title: string
  short: string
  text: string[]
  lists?: { title: string; items: string[] }[]
  /** Where its prices are. */
  prices: { label: string; href: string }
}

/** content/globals/prices.json */
export type PriceRow = { label: string; price: string }
export type PriceGroup = { id: string; name: string; rows: PriceRow[]; more?: { name: string; rows: PriceRow[] } }
