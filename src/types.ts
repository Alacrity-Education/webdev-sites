import type { VehicleKind } from '@/components/Vehicle'

export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; vehicle?: VehicleKind; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** One unit. `cells` follow the category's `columns`; `volume` (m³) draws the bar. */
export type Model = { name: string; slug: string; volume?: number; cells: string[] }
export type Category = {
  id: number
  slug: VehicleKind
  title: string
  /** One line for lists and for the home page. */
  short: string
  columns: string[]
  models: Model[]
}
