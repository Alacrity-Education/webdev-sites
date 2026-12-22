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
  /** The front page has a wide photo over a red panel; every other page a plain header. */
  type?: 'home'
  title: string
  lead?: string
  image?: Img
  caption?: string
  links?: LinkItem[]
}

export type Entry = {
  anchor: string
  title: string
  kind: string
  body?: string[]
  image?: Img
  links?: LinkItem[]
}
export type ProgramItem = { when?: string; title: string; note?: string; place?: string }

export type Block = { heading?: string; anchor?: string; tint?: boolean } & (
  | { blockType: 'prose'; body: string[]; image?: Img; caption?: string; links?: LinkItem[] }
  | { blockType: 'list'; ordered?: boolean; intro?: string; items: string[]; link?: LinkItem }
  | { blockType: 'cards'; intro?: string; items: { title: string; text?: string; href?: string; image?: Img }[]; link?: LinkItem }
  | { blockType: 'entries'; intro?: string; items: Entry[] }
  | { blockType: 'links'; intro?: string; items: LinkItem[] }
  | { blockType: 'facts'; intro?: string; items: [string, string][]; note?: string }
  | { blockType: 'table'; intro?: string; head: string[]; rows: string[][]; note?: string }
  | { blockType: 'gallery'; intro?: string; items: { image: Img; caption: string }[]; link?: LinkItem }
  | { blockType: 'program'; intro?: string; months: { name: string; items: ProgramItem[] }[] }
  | { blockType: 'dates'; intro?: string; items: { when: string; title: string; text: string; href: string }[]; link?: LinkItem }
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
  map: string
  people: { role: string; name: string }[]
}
export type Nav = { items: MenuItem[]; cta: MenuLink }
