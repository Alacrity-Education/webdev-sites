import type { Hours } from '@/hours/dates'

export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: the drawing of the building in src/components/Drawing.tsx. */
  drawing?: 'facade'
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/**
 * One line of a collection point's hours.
 * `time` is what the centre publishes when it does not say on which days ("7:30–9:30").
 * `hours` is for hours published with their days: it adds the week table, the mark for
 * today and "open now". `unknown` lists the rows (0 is Monday) for which nothing is published.
 */
export type Service = { label: string; time?: string; hours?: Hours; unknown?: number[] }
export type Point = {
  id: string
  name: string
  address: string[]
  /** Only when this point has its own number; otherwise the centre's. */
  phone?: string
  /** Everything done at this point, in the order it should be read. */
  services: Service[]
  note?: string
  /** The point the centre itself marks on its map. Without it, directions go by address and there is no map. */
  lat?: number
  lng?: number
}

/** `id` lets an audience on the results page point at a service other than the first. */
export type ResultsService = { id?: string; url: string; label: string }

/** content/globals/lab.json: every fact that belongs to the centre as a whole. */
export type Lab = {
  name: string
  legalName: string
  kind: string
  city: string
  /** `form`: the contact page of the official website has a form. */
  official: { url: string; label: string; contact: string; form?: boolean }
  /** When the official pages were last read. */
  checked: string
  /** `phone` as published. The dial form, {{contact.tel}} or {{contact.tel2}}, is worked out from it in src/data/site.ts. */
  contact: { phone: string; phone2?: string; email?: string }
  /** Services where results are read, the main one first. */
  results?: ResultsService[]
  logo: { src: string; light: string; width: number; height: number }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
  points: Point[]
}

/** content/globals/doctors.json */
export type Specialty = { id: string; name: string; people: { name: string; role?: string }[] }
export type Doctors = { source: string; specialties: Specialty[]; investigations: Specialty[] }
