export type Action = { label: string; href: string }
/** A record in content/media: a photo on the firm's website (url only) or a resized copy (variants). */
export type Photo = { id: number; alt: string; url: string; width: number; height: number; variants?: { url: string; width: number }[] }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: the photo seen through the lenses of the logo. */
  lenses?: Photo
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

/** content/globals/shop.json: every fact that belongs to the firm as a whole. */
export type Shop = {
  name: string
  fullName: string
  legal: string
  official: { url: string; label: string }
  facebook: string
  /** Numbers as people read them. The dial form, {{contact.tel}}, is worked out in src/data/site.ts. */
  contact: { phone: string; landline: string; email: string }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
  address: { lines: string[]; hint: string; map: string }
}
