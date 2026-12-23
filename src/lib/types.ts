import type { Lang } from './i18n'

export type PhotoSet = 'references' | 'premises' | 'workmanship'
export type Media = {
  id: number
  alt: string
  altHu: string
  url: string
  width: number
  height: number
  mimeType: string
  sizes: Record<string, never>
  /** The company's gallery it belongs to. */
  set?: PhotoSet
}
export type Link = { label: string; href: string }
export type Piece = { size: string; tolerance: number; pieces: number; price: number }
export type Products = { source: string; year: number; bigBag: number; cobbles: Piece[]; kerbs: Piece[] }
export type Quote = { name: string } & Partial<Record<Lang, string>>
export type Company = {
  name: string
  legalName: string
  taxId: string
  registry: string
  phone: Link
  email: string
  address: Record<Lang, string[]>
  logo: { url: string; width: number; height: number }
  facebook: string
  map: { page: string; embed: string }
  euNotice: string
  official: Record<Lang, string>
  officialGallery: Record<Lang, string>
}

export type Block =
  | { blockType: 'hero'; title: string; lead: string; drawing: { title: string; text: string; action: Link }; actions: Link[] }
  | { blockType: 'head'; title: string; lead: string }
  | { blockType: 'wide'; image: Media }
  | { blockType: 'split'; title: string; text: string[]; image: Media; list?: string[] }
  | { blockType: 'products'; title: string; items: { title: string; text: string; image: Media; href: string }[] }
  | { blockType: 'photos'; title: string; text?: string; images: Media[]; action?: Link }
  | { blockType: 'quotes'; title: string }
  | { blockType: 'contact'; title: string; text: string }
  | { blockType: 'sizes'; kind: 'cobbles' | 'kerbs'; title: string; notes: string[] }
  | { blockType: 'text'; title: string; text: string[]; pale?: boolean }
  | { blockType: 'prices'; notes: string[]; cobbles: string; kerbs: string; intro: string; ask: string; missing: string }
  | { blockType: 'gallery'; set: PhotoSet; id: string; title: string }
  | { blockType: 'details'; image: Media; missing: string[] }

export type Page = {
  id: number
  /** The same in both languages. */
  key: string
  slug: string
  _status: 'published' | 'draft'
  layout: Block[]
  meta: { title: string; description: string }
}
