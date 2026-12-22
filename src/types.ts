export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: the drawing of the eye beside the title. */
  drawing?: boolean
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
  official: { url: string; label: string; contact: string }
  /** When the official pages were last read. */
  checked: string
  /** `phone` as people read it. The dial form, {{contact.tel}}, is worked out from it in src/data/site.ts. */
  contact: { phone: string; fax: string; email: string }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
  address: { lines: string[] }
}
