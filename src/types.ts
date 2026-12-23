/** `crop` is the part of the file to show, in pixels of the file: left, top, width, height. */
export type Media = { id: number; alt: string; url: string; width: number; height: number; crop?: [number, number, number, number] }
export type Action = { label: string; href: string }
export type Enclosures = { alt: string; groups: { label: string; heights: number[] }[]; note: string }
export type Hero = {
  title: string
  lead?: string
  /** Home page only: the enclosure sizes of the product table, drawn to scale. */
  enclosures?: Enclosures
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
