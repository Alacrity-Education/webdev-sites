export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page: the drawing with the six product groups under the title */
  scene?: boolean
}
export type Contact = { phones: { label: string; value: string; href: string }[]; fax: string; email: string; address: string[] }
/** One product group. `art` names its part of the drawing in components/Scene.tsx. */
export type Product = { id: string; title: string; art: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
