export type Action = { label: string; href: string }
/** A photo, filled in from content/media by src/data. */
export type Photo = { alt: string; url: string; width: number; height: number }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Contact = { legal: string; phones: { label: string; value: string; href: string }[]; email: string; address: string[] }
/** One category of the catalogue (content/globals/catalog.json). Without groups, it is supplied on request. */
export type Category = {
  id: string
  title: string
  short: string
  art?: string
  text?: string
  service?: string
  groups?: { title?: string; products: { name: string; details?: string[] }[] }[]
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
