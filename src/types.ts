export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; media?: Media; caption?: string }
export type Contact = {
  name: string
  /** `role` is the label the company gives the number on its contact page. */
  phones: { role: string; numbers: Action[] }[]
  email: string
  /** mailto: address with a subject and headings already filled in. */
  mail: string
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
