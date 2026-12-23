export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; /** Front page: the road with the vehicles. */ road?: boolean }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** content/globals/clinic.json: every fact that belongs to the clinic as a whole. */
export type Clinic = {
  name: string
  legalName: string
  /** Second line of the name in the header. */
  kind: string
  official: { url: string; label: string }
  /** `phone` and `mobile` as published; src/utilities/phone.ts works out the dial form. */
  contact: { phone: string; mobile: string; email: string; /** Medical services and contracts. */ contracts: string }
  address: string[]
  departments: { name: string; note?: string; phones: string[] }[]
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
}

/** content/globals/hours.json: the same hours on every day named in `days`. */
export type Slot = { id: string; label: string; days: string; from: string; to: string; note?: string }
export type Hours = { slots: Slot[] }
