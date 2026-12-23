import type { Lang } from './i18n'

export type Local = Record<Lang, string>
export type Media = {
  id: number
  alt: Local
  /** Shown under the photo and in the viewer. */
  caption?: Local
  url: string
  width: number
  height: number
  mimeType: string
  sizes: Record<string, never>
  /** The company's own smaller copy, used in the grids. */
  thumb?: { url: string; width: number; height: number }
  /** The gallery it belongs to. */
  set?: string
}
export type Link = { label: string; href: string }
export type Company = {
  name: string
  legalName: string
  phones: Link[]
  email: string
  address: Record<Lang, string[]>
  map: string
  official: Local
}

export type Block =
  | { blockType: 'hero'; title: string; lead: string; image: Media; actions: Link[] }
  | { blockType: 'head'; title: string; lead?: string; actions?: Link[] }
  | { blockType: 'tiles'; title?: string; items: { title: string; text?: string; image: Media; href: string }[] }
  | { blockType: 'stones'; title: string; text: string; rows: { title: string; href: string; action: string; images: Media[] }[] }
  | { blockType: 'split'; title: string; text: string[]; list?: string[]; after?: string[]; image: Media; flip?: boolean; pale?: boolean; action?: Link }
  | { blockType: 'years'; title: string; items: { year: string; text: string }[]; action?: Link; pale?: boolean }
  | { blockType: 'gallery'; set: string; id?: string; title?: string; text?: string[]; swatches?: boolean }
  | { blockType: 'text'; id?: string; title: string; quote?: { text: string; by: string }; text: string[]; pale?: boolean }
  | { blockType: 'more'; title: string; links: Link[] }
  | { blockType: 'ask'; title: string; text: string; subject: string }
  | { blockType: 'details'; missing: string[]; feedback: { title: string; text: string; action: string; subject: string }; street: string }

export type Page = {
  id: number
  /** The same in both languages. */
  key: string
  slug: string
  _status: 'published' | 'draft'
  layout: Block[]
  meta: { title: string; description: string }
}
