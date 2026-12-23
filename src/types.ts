export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  focus?: string
  variants?: { url: string; width: number; height: number }[]
}
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; image?: Media }
export type Contact = {
  name: string
  phone: Action
  fax: string
  email: string
  address: string[]
  hours: { days: string; time: string }[]
  map: string
  form: string
  facebook: string
}
export type Milling = { name: string; axes: number; x: number; y: number; z: number }
export type Turning = { name: string; d: number; l: number }
export type Machines = { milling: Milling[]; turning: Turning[] }
export type Column = { title: string; text?: string[]; list?: string[]; link?: Action; placeholder?: string }
export type Block = { id?: string; title?: string; tone?: 'pale' } & (
  | { blockType: 'parts'; text: string; groups: { title: string; items: Media[] }[]; link: Action }
  | { blockType: 'split'; text?: string[]; list?: string[]; link?: Action; image: Media; flip?: boolean }
  | { blockType: 'links'; items: Action[] }
  | { blockType: 'names'; items: string[]; text: string }
  | { blockType: 'services'; items: { id: string; title: string; text?: string; ask: string }[] }
  | { blockType: 'facts'; items: { label: string; value: string }[] }
  | { blockType: 'columns'; columns: Column[] }
  | { blockType: 'offer'; text: string; columns: Column[] }
  | { blockType: 'equipment'; columns: Column[]; images: Media[]; text: string }
  | { blockType: 'fit'; text: string }
  | { blockType: 'sheets'; items: { image: Media; label: string }[]; text: string }
  | { blockType: 'placeholder'; text: string }
  | { blockType: 'visit' | 'contact'; image: Media }
)
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
