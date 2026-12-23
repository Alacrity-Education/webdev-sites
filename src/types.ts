export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** The same picture in several widths, for srcset. */
  variants?: { url: string; width: number; height: number }[]
  /** Where object-fit: cover keeps the picture, for example "50% 20%". */
  focus?: string
}
export type Action = { label: string; href: string }
export type Fact = { label: string; text: string }
export type Hero = { title: string; lead?: string; image?: Media; facts?: Fact[]; actions?: Action[] }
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
  /** The person the company names for lettings. */
  rental: { name: string; phone: string; email: string; second: { name: string; email: string } }
  fax: string
  email: string
  map: string
  cui: string
  register: string
  iban: string
  bank: string
}
