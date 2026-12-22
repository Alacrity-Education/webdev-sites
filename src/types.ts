export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** A smaller file for the grid; the viewer opens `url`. */
  thumb?: string
  /** Where object-fit: cover keeps the picture, for example "50% 20%". */
  focus?: string
}
export type Action = { label: string; href: string }
export type Fact = { label: string; text: string }
export type Hero = { title: string; lead?: string; image?: Media; note?: string; facts?: Fact[]; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  /** Shown in the header instead of the general number, where the company gives a separate one. */
  phone?: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Company = {
  name: string
  street: string
  city: string
  phones: string[]
  mobiles: string[]
  fax: string
  email: string
  map: string
}
