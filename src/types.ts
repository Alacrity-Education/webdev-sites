export type Action = { label: string; href: string }
/** A linked photo. The centre's own photos are 350 px wide, so they are never shown larger. */
export type Media = { id: number; alt: string; url: string; width: number; height: number; caption?: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** The page this one belongs to, shown above the title. */
  parent?: Action
  /** Front page only: the sign of the centre, large. */
  sign?: boolean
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

/** content/globals/clinic.json: every fact that belongs to the centre as a whole. */
export type Clinic = {
  name: string
  company: string
  kind: string
  official: { url: string; label: string }
  /** One number in each field, as people read it. The dial forms, {{contact.tel}} and {{contact.mobileTel}}, are worked out in src/data/site.ts. */
  contact: { phone: string; mobile: string; email: string; emailGeneral: string }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
  address: { lines: string[]; landmark: string; map: string }
  hours: { days: string; time: string }[]
}
