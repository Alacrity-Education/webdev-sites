import type { Lang } from './i18n'

export type ByLang = Record<Lang, string>
export type Media = {
  id: number
  alt: ByLang
  /** The full photo, on the company's website. */
  url: string
  width: number
  height: number
  mimeType: string
  sizes: Record<string, never>
  /** Our smaller copy, for grids and cards. */
  thumb: { url: string; width: number }
}
export type Link = { label: string; href: string }
export type Company = {
  name: string
  legalName: ByLang
  /** In the order used across the site: the number in the original header first. */
  phones: Link[]
  email: string
  address: Record<Lang, string[]>
  logo: { url: string; width: number; height: number }
  facebook: string
  map: string
  official: ByLang
}

export type Block =
  | { blockType: 'hero'; title: string; lead: string; image: Media; actions: Link[] }
  | { blockType: 'head'; title: string; lead: string }
  | { blockType: 'band'; title: string; text: string[]; image: Media; action?: Link }
  | { blockType: 'split'; title: string; text: string[]; image: Media; list?: string[] }
  | { blockType: 'products'; title: string; items: { title: string; size?: string; text: string; image: Media; href: string }[]; action: Link }
  | { blockType: 'colours'; title: string; text: string[]; names: [string, string, string, string]; image: Media }
  | { blockType: 'uses'; title: string; text?: string; lists: { title: string; items: string[] }[]; action?: Link }
  | { blockType: 'compare'; title: string; columns: string[]; rows: { href: string; cells: string[] }[]; note: string }
  | { blockType: 'product'; id: string; title: string; text: string[]; specs?: { label: string; value: string }[]; missing?: string[]; images: Media[]; first?: number }
  | { blockType: 'photos'; title?: string; text?: string; images: Media[]; action?: Link; first?: number }
  | { blockType: 'text'; title?: string; text: string[]; pale?: boolean }
  | { blockType: 'missing'; items: string[] }
  | { blockType: 'offer'; title: string; specs: { label: string; value: string }[]; note: string; image: Media }
  | { blockType: 'contact'; title: string; text: string }
  | { blockType: 'details'; image: Media; missing: string[] }

export type Page = {
  id: number
  /** The same in every language. */
  key: string
  slug: string
  _status: 'published' | 'draft'
  layout: Block[]
  meta: { title: string; description: string }
}
