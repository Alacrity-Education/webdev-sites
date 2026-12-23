export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; services?: Action[] }
export type Contact = {
  name: string
  cui: string
  email: string
  /** mailto: address with a subject and headings already filled in. */
  mail: string
  /** The workshop, where visitors go. */
  workshop: string[]
  /** The registered office. */
  office: string[]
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
