import type { Lang } from './i18n'

/** The same text in both languages, or one per language. */
export type Text = string | Record<Lang, string>
export type Media = {
  id: number
  alt: Text
  url: string
  width: number
  height: number
  mimeType: string
  sizes: Record<string, never>
  /** Only for our own resized copies. */
  small?: { url: string; width: number }
}
export type Link = { label: string; href: string }
export type Desk = {
  id: string
  title: Text
  phone: Link
  phoneLabel: Text
  hours: { days: Text; time: string }[]
}
export type Company = {
  name: string
  legalName: string
  email: string
  address: Record<Lang, string[]>
  desks: Desk[]
  hoursNote: Text
  map: string
  official: string
  officialLinks: { label: Text; href: string }[]
}
export type Table = { caption: Text; columns: Text[]; rows: { label: Text; cells: string[] }[] }
export type Product = {
  id: string
  name: Text
  image?: Media
  text?: Text
  facts?: { label: Text; value: Text }[]
  list?: Record<Lang, string[]>
  table?: Table
  note?: Text
}
export type Group = { id: string; name: Text; image?: Media; text?: Text; products?: Product[] }
export type Category = {
  id: number
  _status: 'published' | 'draft'
  slug: Record<Lang, string>
  name: Text
  image: Media
  /** Other words visitors may search for. */
  keywords?: Text
  groups: Group[]
}
export type MapLabel = { text: string; x: number; y: number; turn?: number; main?: boolean; wide?: boolean }

export type Block =
  | { blockType: 'hero'; title: string; lead: string; image: Media; actions: Link[] }
  | { blockType: 'head'; title: string; lead: string }
  | { blockType: 'desks'; title?: string }
  | { blockType: 'range'; title: string; search: { title: string; text: string; href: string } }
  | { blockType: 'services'; title?: string; items: { title: string; text: string; link?: Link }[]; action?: Link }
  | { blockType: 'brands'; title: string }
  | { blockType: 'about'; title: string; text: string[]; action: Link }
  | { blockType: 'prose'; title?: string; text?: string[]; list?: string[]; action?: Link; tone?: 'pale' }
  | { blockType: 'catalog' }
  | { blockType: 'map'; title: string; labels: MapLabel[]; here: string; alt: string; link: string }

export type Page = {
  id: number
  /** The same in every language. */
  key: string
  slug: string
  _status: 'published' | 'draft'
  /** Name in the menu. */
  label: string
  layout: Block[]
  meta: { title: string; description: string }
}
