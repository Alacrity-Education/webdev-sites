export type Variant = { url: string; width: number; height: number }
export type Media = Variant & { id?: number; alt: string; variants?: Variant[] }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  caption?: string
  actions?: Action[]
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
/** One machine: content/machines/*.json, copied from its page on tehnoland.ro. */
export type Machine = {
  id: number
  slug: string
  brand: string
  category: string
  name: string
  subtitle: string
  summary: string
  specs: { label: string; value: string }[]
  text: string[]
  list?: string[]
  images: Media[]
  pdf?: { url: string; lang: string; size: string }
  source: string
  modified: string
}
