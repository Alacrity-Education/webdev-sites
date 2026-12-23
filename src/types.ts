import type { MenuItem, MenuLink } from '@/components/SiteMenu'
import type { Lang } from '@/site/strings'

export type Media = {
  id: number
  alt: string
  altEn?: string
  url: string
  width: number
  height: number
  /** Where object-fit: cover keeps the picture, for example "50% 20%". */
  focus?: string
}
export type Action = { label: string; href: string }
export type Fact = { label: string; text: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  /** The same in both languages: the language switch leads from one to the other. */
  key: string
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Header = { items: MenuItem[]; cta: MenuLink; notice: string }
export type Company = {
  name: string
  street: string
  city: string
  phones: string[]
  mobile: string
  fax: string
  email: string
  register: string
  taxId: string
  map: string
}
export type Compartment = { id: string; area: number }
