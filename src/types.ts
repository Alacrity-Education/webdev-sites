export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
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
export type Phone = { label: string; number: string; tel: string }
export type Place = {
  id: string
  kind: string
  name: string
  address: string
  hint?: string
  hours: { days: string; time: string }[]
  phones: Phone[]
  map: Action
}
