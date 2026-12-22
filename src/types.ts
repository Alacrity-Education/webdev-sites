import type { Hours } from '@/hours/dates'

export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: phones and hours beside the title, with the dog and the cat. */
  front?: boolean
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

/** content/globals/clinic.json: every fact that belongs to the clinic as a whole. */
export type Clinic = {
  name: string
  fullName: string
  kind: string
  official: { url: string; label: string }
  /** When the official pages were last read. */
  checked: string
  /** As people read them. The dial forms are worked out by src/utilities/phone.ts. */
  contact: { phone: string; mobile: string; email: string }
  /** `point` is latitude and longitude, from the map on the clinic's own site. */
  address: { lines: string[]; area: string; point: [number, number] }
  hours: Hours
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
}
