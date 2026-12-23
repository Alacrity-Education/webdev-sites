export type Media = { id: number; alt: string; url: string; width: number; height: number; source?: string }
export type Action = { label: string; href: string }
export type Photo = { image: Media; caption?: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** The link above the title, on pages under another page. */
  back?: Action
  /** Home page only: the drawing of the building. */
  building?: boolean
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
/** One product of the catalogue: its name, what the company says about it and its data sheets. */
export type Model = { name: string; note?: string; href?: string; files?: Action[] }
/** One of the six groups of the catalogue (content/globals/catalog.json). */
export type Group = { id: string; title: string; text: string; items: { label: string; slug: string; what: string; image?: Media }[] }
