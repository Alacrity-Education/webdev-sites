export type Lang = 'ro' | 'en'
export type Media = { id: number; alt: string; altEn: string; url: string; width: number; height: number; focus?: string }
export type Action = { label: string; href: string; external?: boolean }
/** Contact data in one language; the file holds the English form beside the Romanian one. */
export type Contact = {
  name: string
  phone: Action
  fax: string
  technical: Action
  email: string
  address: string[]
  registration: string
  map: string
}
export type Section = { id?: string; title: string; text?: string[]; list?: string[]; links?: Action[] }
export type Block = { id?: string; title?: string; text?: string[]; links?: Action[] } & (
  | { blockType: 'services'; items: { label: string; value: string; text: string; href: string }[] }
  | { blockType: 'countries'; items: string[] }
  | { blockType: 'projects'; pick: number[]; full?: boolean }
  | { blockType: 'feature'; image: Media; caption?: string; list?: string[]; flip?: boolean }
  | { blockType: 'columns'; tone?: 'pale'; items: Section[] }
  | { blockType: 'table'; head: string[]; rows: string[][]; note?: string }
  | { blockType: 'photos'; items: Media[] }
  | { blockType: 'placeholder'; items: string[] }
  | { blockType: 'offer' | 'contact' }
)
export type Page = {
  id: number
  lang: Lang
  /** The same page in the two languages has the same key. */
  key: string
  slug: string
  title: string
  hero: { title: string; lead?: string; actions?: Action[]; image?: Media }
  layout: Block[]
  meta: { title: string; description: string }
}
type ProjectText = { title: string; place: string; text?: string; list?: string[]; client?: string }
export type Project = { id: number; image: Media; ro: ProjectText; en: ProjectText }
