export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Where object-fit: cover keeps the picture, for example "50% 20%". */
  focus?: string
}
export type Action = { label: string; href: string }
/** A direct number, for one thing people call about. */
export type Line = { id: string; label: string; text: string; phone: string; href: string }
/** `lines` are ids of the direct numbers in company.json. */
export type Hero = { title: string; lead?: string; image?: Media; lines: string[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Company = {
  name: string
  motto: string
  street: string
  city: string
  phone: string
  fax: string
  email: string
  map: string
  lines: Line[]
}
