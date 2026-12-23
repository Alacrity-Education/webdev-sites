import type { Key, Lang } from './i18n'

export type Media = { id: number; alt: string; altEn: string; altFr: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
/** content/globals/contact.json. `x`, `y` are positions on public/harta-rasnov.svg, in percent. */
export type Contact = {
  /** `intl` is shown on the pages in other languages. */
  phones: { label: string; intl: string; href: string }[]
  email: string
  address: string
  county: Record<Lang, string>
  map: string
  facebook: string
  pin: { x: number; y: number }
  labels: { text: Record<Lang, string>; x: number; y: number; turn?: number }[]
}
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  /** The simple winter drawing, where there is no photo yet. */
  drawing?: boolean
  actions?: Action[]
}
export type Mail = { subject: string; body: string }
export type Tour = { title: string; href: string; facts: string; text: string; image?: Media; focus?: string }
export type Block =
  | { blockType: 'tours'; title: string; items: Tour[] }
  | { blockType: 'compare'; id?: string; title: string; text: string; heads: string[]; rows: { label: string; cells: string[] }[]; note: string }
  | { blockType: 'split'; title: string; text: string[]; image: Media; focus?: string; flip?: boolean; actions?: Action[] }
  | { blockType: 'columns'; id?: string; title: string; items: { title: string; text: string[] }[]; actions?: Action[] }
  | { blockType: 'strip'; title: string; images: Media[]; action: Action }
  | { blockType: 'facts'; title: string; items: { label: string; value: string }[]; note?: string }
  | { blockType: 'years'; title: string; items: { year: string; text: string }[]; note?: string }
  | { blockType: 'list'; title: string; items: string[]; note?: string; image?: Media; focus?: string }
  | { blockType: 'placeholder'; title: string; text: string; items: string[] }
  | { blockType: 'ask'; title: string; text: string; mail: Mail }
  | { blockType: 'gallery'; title: string; photos: Media[] }
  | { blockType: 'panoramas'; title: string; images: Media[] }
  | { blockType: 'videos'; title: string; items: { src: string; poster: string; caption: string }[] }
  | { blockType: 'contact'; title: string; text?: string; mapNote: string; mapLink: string; mail: Mail; facebook: string }
export type Page = {
  id: number
  lang: Lang
  key: Key
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
