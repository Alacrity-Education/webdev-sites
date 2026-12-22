export type Lang = 'ro' | 'en'
export type Media = {
  id: number
  alt: string
  altEn: string
  url: string
  width: number
  height: number
  /** Where object-fit: cover keeps the picture, for example "50% 20%". */
  focus?: string
}
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  lang: Lang
  /** The same page in the other language. */
  other: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Company = {
  name: string
  form: Record<Lang, string>
  street: Record<Lang, string>
  city: Record<Lang, string>
  phones: string[]
  fax: string
  faxNote: Record<Lang, string>
  email: string
  hours: Record<Lang, string>
  hoursNote: Record<Lang, string>
  register: string
  taxId: string
  map: string
}
