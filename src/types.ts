export type Action = { label: string; href: string }
/** A linked photo, filled in from content/media by src/data. */
export type Photo = { alt: string; url: string; width: number; height: number }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Contact = { legal: string; registration: string[]; phones: { label: string; value: string; href: string }[]; email: string; address: string[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
