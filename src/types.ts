export type Media = { id: number; alt: string; url: string; width: number; height: number; srcSet?: string }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
export type Contact = { name: string; phone: Action; email: string; address: string[] }
/** One row of the size table. Ranges are [from, to]. */
export type Size = {
  type: string
  disperser: [number, number]
  reinforcer: [number, number]
  diameter: string
  weight: string
  roll: number
  carton: number
  pallet: number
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
