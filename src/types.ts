export type Variant = { url: string; width: number; height: number }
export type Media = { id: number; alt: string; url: string; width: number; height: number; focus?: string; variants?: Variant[] }
export type Action = { label: string; href: string }
/** The part of the drawn hall that shows one group of products. */
export type HallView = 'ridicat' | 'alimentare' | 'rulare' | 'radio' | 'posturi' | 'conveioare'
export type Hero = {
  title: string
  lead?: string
  crumbs?: Action[]
  image?: Media
  view?: HallView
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
