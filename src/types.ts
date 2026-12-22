import type { Hours } from '@/hours/dates'

export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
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
  slogan: string
  official: { url: string; label: string }
  /** When the official pages were last read. */
  checked: string
  /** One number in each field, as people read it. {{contact.tel}} and {{contact.tel2}} are worked out in src/data/site.ts. */
  contact: { phone: string; phone2: string; email: string }
  map: string
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
  address: string[]
  hours: Hours
}
