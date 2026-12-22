import type { Hours } from '@/hours/dates'

export type Media = {
  id: number
  alt: string
  /** The name the company gives the model. */
  caption?: string
  url: string
  width: number
  height: number
  /** Other sizes of the same photo, published by the same website. */
  variants?: { url: string; width: number }[]
  fit?: 'contain'
}
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; parent?: Action; image?: Media; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Place = { name: string; embed: string; lat: number; lng: number }
export type Shop = Place & {
  id: string
  alias: string
  address: string
  place: string
  phone: string
  hours: Hours
}
export type Company = {
  company: { name: string; address: string[]; email: string; phones: string[]; fax: string; factory: Place }
  checked: string
  source: string
  shops: Shop[]
}
