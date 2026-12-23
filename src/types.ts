export type Action = { label: string; href: string }
/** The drawings in src/components/Teeth.tsx. */
export type Scene = 'home' | 'rehabilitation' | 'surgery' | 'aesthetics'
export type Hero = { title: string; lead?: string; actions?: Action[]; scene?: Scene }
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
  legal: string
  official: { url: string; label: string }
  phone: string
  fax: string
  /** How old the contact details are, and the request to phone first. */
  note: string
  address: { lines: string[]; map: string }
}
