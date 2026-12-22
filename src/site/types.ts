import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes. Pages: content/pages; facts used on every page: content/globals/site.json. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  focus?: string
  /** A drawing or poster: show all of it instead of cropping. */
  fit?: 'contain'
  /** Smaller copies, only for the photos kept in public/images. */
  variants?: { url: string; width: number; height: number }[]
}
export type LinkItem = { label: string; href: string; note?: string }

export type Hero = {
  /** The front page has a blue panel beside a wide photo; every other page a plain header. */
  type?: 'home'
  title: string
  lead?: string
  image?: Img
  caption?: string
  links?: LinkItem[]
}

/** `until` (Romanian time) turns into "open" or "ended" in the visitor's browser. */
export type NewsItem = {
  date: string
  title: string
  text: string
  href: string
  until: string
  open: string
  ended: string
}
export type Entry = {
  anchor: string
  title: string
  kind: string
  body?: string[]
  image?: Img
  links?: LinkItem[]
}
export type AgendaItem = { start: string; end?: string; title: string; note?: string; place?: string }

export type Block = { heading?: string; anchor?: string; tint?: boolean } & (
  | { blockType: 'prose'; body: string[]; image?: Img; caption?: string; links?: LinkItem[] }
  | { blockType: 'list'; intro?: string; items: string[]; link?: LinkItem }
  | { blockType: 'cards'; intro?: string; items: { title: string; text?: string; href?: string; image?: Img }[]; link?: LinkItem }
  | { blockType: 'entries'; intro?: string; items: Entry[] }
  | { blockType: 'news'; items: NewsItem[] }
  | { blockType: 'links'; intro?: string; items: LinkItem[] }
  | { blockType: 'facts'; intro?: string; items: [string, string][]; note?: string }
  | { blockType: 'table'; intro?: string; head: string[]; rows: string[][]; note?: string }
  | { blockType: 'staff'; intro?: string; groups: { label: string; people: { name: string; role?: string }[] }[] }
  | { blockType: 'timeline'; intro?: string; items: { date: string; title: string; text: string }[] }
  | { blockType: 'essay'; intro?: string; parts: { anchor: string; heading: string; body: string[] }[]; signature: string }
  | { blockType: 'agenda' }
  | { blockType: 'highlights'; intro?: string; starts: string[]; link: LinkItem }
  | { blockType: 'contact' }
  | { blockType: 'missing'; body: string }
)

export type PageDoc = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title: string; description: string }
}

export type Site = {
  official: string
  address: string
  postal: string
  phone: string
  phoneHref: string
  email: string
  fiscal: string
  map: string
  /** Monday first; null on days that the published timetable does not list. */
  week: ([string, string] | null)[]
}
export type Agenda = { year: number; items: AgendaItem[] }
export type Nav = { items: MenuItem[]; cta: MenuLink }
