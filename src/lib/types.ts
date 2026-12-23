import type { Lang } from './i18n'

export type ByLang = Record<Lang, string>
export type Media = {
  id: number
  alt: ByLang
  /** The largest copy: the company's own file, or ours where the original is too heavy. */
  url: string
  width: number
  height: number
  mimeType: string
  variants: { url: string; width: number }[]
}
export type Link = { label: string; href: string }
export type Company = {
  name: string
  legalName: ByLang
  phone: { href: string; label: ByLang }
  email: string
  address: Record<Lang, string[]>
  map: string
  official: ByLang
  form: ByLang
}
/** A reference work. The place and the kind of work are exactly what the company publishes. */
export type Project = { key: string; place: ByLang; kind?: ByLang; cover: number; photos: Media[] }

export type Block =
  | { blockType: 'hero'; title: string; lead: string; image: Media; link: Link }
  | { blockType: 'head'; title: string; lead: string }
  | { blockType: 'trades'; title: string; items: { title: string; text: string; href: string }[] }
  | { blockType: 'works'; title: string; action: Link }
  | { blockType: 'projects' }
  | { blockType: 'band'; title: string; text: string[]; image: Media; action: Link }
  | { blockType: 'reasons'; title: string; items: { title: string; text: string }[] }
  | { blockType: 'split'; title: string; text: string[]; image: Media; caption: string }
  | { blockType: 'service'; id: string; title: string; text?: string; list: string[]; image?: Media; example?: Link }
  | { blockType: 'phases'; title: string; text: string; items: string[] }
  | { blockType: 'missing'; items: string[] }
  | { blockType: 'contact'; title: string; text: string }
  | { blockType: 'details'; title: string; text: string; missing: string[] }

export type Page = {
  id: number
  /** The same in every language. */
  key: string
  slug: string
  _status: 'published' | 'draft'
  layout: Block[]
  meta: { title: string; description: string }
}
