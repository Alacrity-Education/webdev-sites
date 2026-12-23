export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Contact = {
  name: string
  phone: Action
  fax: string
  email: string
  address: string[]
  person: string
}
export type Task = { title: string; image: Media; links: Action[] }
export type Block = { title?: string } & (
  | { blockType: 'tasks'; items: Task[] }
  | { blockType: 'groups' | 'picker' | 'callus'; text: string }
  | { blockType: 'contact' | 'request' }
)
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** One diameter with the lengths it comes in; none for nuts and washers. */
export type Size = { d: string; l: number[] }
export type Product = {
  id: number
  slug: string
  title: string
  /** "Ciocan rotopercutor": the title without maker and model. */
  kind: string
  model: string
  maker: string
  image: Media
  official: string
  /** The three or four figures shown in lists. */
  key: [string, string][]
  text?: string[]
  points?: string[]
  /** Titled lists, for machines described part by part. */
  groups?: [string, string[]][]
  specs?: [string, string][]
  /** Several models side by side: the first column names the figure. */
  table?: { head: string[]; rows: string[][] }
  /** What comes in the box. */
  set?: string[]
  sizes?: Size[]
  sizesNote?: string
  /** Hexagon bolts are drawn to scale: threaded in full or in part. */
  draw?: 'full' | 'part'
}
/** A hand tool sold in several sizes, without a page of its own. */
export type Item = { id: number; slug: string; title: string; image: Media; variants: string[] }
export type Sub = { slug: string; title: string; text?: string; products?: Product[]; items?: Item[] }
export type Group = {
  id: number
  slug: string
  title: string
  kind: string
  lead: string
  text?: string[]
  offer?: { title: string; items: string[] }
  count: number
  official: string
  subs: Sub[]
}
