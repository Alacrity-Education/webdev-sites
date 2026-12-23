export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; image?: Media; logo?: Media }
export type Contact = {
  name: string
  phone: Action
  fax: string
  emails: string[]
  address: string[]
  map: string
  form: string
}

/** A drilling rig or penetrometer: content/machines/. */
export type Machine = {
  id: number
  slug: string
  brand: 'beretta' | 'pagani'
  series?: string
  name: string
  kind: string
  image?: Media
  specs: { label: string; value: string }[]
  /** Lowest published value of each, for sorting: kg, daNm, HP. Without torque the model comes last. */
  sort?: { kg: number; kgMax: number; torque?: number; hp?: number }
  /** Standard rotary head, in content/globals/heads.json. */
  head?: string
  note?: string
  brochure?: string
}
export type Head = { name: string; group: string; image?: Media; specs: { label: string; value: string }[] }
export type Shot = { image: Media; caption?: string }
export type Project = { client: string; where?: string; machines: string; links?: string[]; photos: Media[] }
export type Event = { title: string; when: string; where: string; text?: string; photos?: Media[] }
export type Column = { title: string; text?: string[]; list?: string[]; link?: Action }

export type Block = { id?: string; title?: string; intro?: string[]; tone?: 'pale' | 'dark' } & (
  | { blockType: 'prose'; text?: string[]; list?: string[]; after?: string[]; actions?: Action[] }
  | { blockType: 'split'; text: string[]; list?: string[]; after?: string[]; image?: Media; drawing?: boolean; caption?: string; actions?: Action[] }
  | { blockType: 'table'; columns: string[]; rows: string[][]; note?: string; image?: Media; caption?: string }
  | { blockType: 'columns'; columns: Column[] }
  | { blockType: 'fields'; items: { title: string; text: string; links: Action[] }[] }
  | { blockType: 'brands'; items: { name: string; text: string; href: string; logo?: Media; site?: string }[]; note?: string }
  | { blockType: 'photos'; items: Shot[]; drawing?: boolean }
  | { blockType: 'projects'; items: Project[] }
  | { blockType: 'teaser'; items: { image: Media; label: string; text: string }[]; action: Action }
  | { blockType: 'events'; items: Event[] }
  | { blockType: 'range' }
  | { blockType: 'finder' }
  | { blockType: 'machines'; brand: Machine['brand'] }
  | { blockType: 'heads' }
  | { blockType: 'sizes'; text: string[]; actions?: Action[] }
  | { blockType: 'calculator' }
  | { blockType: 'search' }
  | { blockType: 'offer' }
  | { blockType: 'contact' }
)
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
