export type Media = { id: number; alt: string; url: string; width: number; height: number; focus?: string; variants?: { url: string; width: number; height: number }[] }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  crumbs?: Action[]
  image?: Media
  /** The pages or parts of this group of machines, like the tabs of the old site. */
  tabs?: { label: string; items: Action[] }
  actions?: Action[]
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** What the offer request at the end of the page is about; no request without it. */
  offer?: string
  meta: { title?: string; description: string }
}
export type Company = { name: string; address: string; phone: string; tel: string; fax: string; email: string; notice: string }
