export type Media = { id: number; alt: string; url: string; width: number; height: number; crop?: number }
export type Action = { label: string; href: string }
export type Hero = { crumb?: Action; title: string; lead?: string; image?: Media; actions?: Action[] }
export type Contact = {
  name: string
  legal: string[]
  phones: { label: string; value: string; href?: string }[]
  email: string
  address: string[]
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
