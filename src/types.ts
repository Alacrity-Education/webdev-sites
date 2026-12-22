export type Variant = { url: string; width: number; height: number }
export type Media = { id: number; alt: string; url: string; width: number; height: number; focus?: string; variants?: Variant[] }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; image?: Media; /** A small photograph with square corners in the file. */ framed?: boolean; caption?: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** content/globals/firm.json: every fact that belongs to the firm as a whole. */
export type Firm = {
  name: string
  legalName: string
  official: { url: string; label: string }
  /** When the official pages were last read. */
  checked: string
  /** `phone` as people read it. The dial form, {{contact.tel}}, is worked out from it in src/data/site.ts. */
  contact: { phone: string; mobile: string; email: string; facebook: string }
  address: string[]
  hours: string
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
}

/** content/globals/locations.json */
export type Place = { city: string; lat: number; lng: number; side?: 'left' }
export type Point = Place & {
  id: string
  phones: string[]
  hours: [days: string, time: string][]
  address: string[]
  /** Street and number only: what the directions link searches for. */
  street: string
  email: string
}
export type Partner = {
  name: string
  phones: string[]
  places: (Place & { address: string })[]
  email?: string
  web?: Action
}
export type Locations = { points: Point[]; partners: Partner[] }
