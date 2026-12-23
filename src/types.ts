export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Smaller copies, only for the photos kept in public/images. */
  variants?: { url: string; width: number }[]
}
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; media?: Media }
export type Contact = {
  name: string
  company: string
  /** `role` is the label or the person the company gives with the number. */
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
