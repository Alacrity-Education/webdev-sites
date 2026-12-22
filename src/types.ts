export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** Title and address of the page this one belongs to. */
  parent?: Action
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
export type News = {
  id: number
  date: string
  title: string
  href: string
  text?: string
  tags: string[]
  order: number
}
/** A course, conference or campaign. `when` replaces the formatted dates if the source gives only months. */
export type Event = {
  id: number
  start: string
  end: string
  when?: string
  title: string
  /** The college's post about it. */
  href: string
  place?: string
  credits?: string
  text?: string
  links?: Action[]
  campaign?: boolean
}
/** One post of the official site: [date, category, title, number in its address]. */
export type Post = [string, string, string, number]
