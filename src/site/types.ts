import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes. Pages: content/pages, hunting grounds: content/fonds,
 *  facts used on every page: content/globals/site.json. */
export type LinkItem = { label: string; href: string; note?: string }
export type Photo = { src: string; width: number; height: number; alt: string; caption?: string }

export type Hero = {
  /** The front page shows the photo of the feeding rack, cut along the diagonal of the shield. */
  type?: 'home'
  title: string
  lead?: string
  links?: LinkItem[]
}

export type Block = { heading?: string; anchor?: string; tint?: boolean } & (
  | { blockType: 'prose'; body: string[]; links?: LinkItem[] }
  | { blockType: 'list'; intro?: string; items: string[]; note?: string; links?: LinkItem[] }
  | { blockType: 'cards'; intro?: string; items: { title: string; text?: string; href: string }[] }
  | { blockType: 'links'; intro?: string; items: LinkItem[] }
  /** `amounts`: the last column is a sum, kept beside its row on phones. */
  | { blockType: 'table'; intro?: string; head: string[]; rows: string[][]; amounts?: boolean; note?: string; links?: LinkItem[] }
  | { blockType: 'facts'; intro?: string; items: [string, string][]; note?: string; links?: LinkItem[] }
  | { blockType: 'activities'; items: { title: string; photo: Photo; links: LinkItem[] }[] }
  | { blockType: 'photos'; intro?: string; items: Photo[]; note?: string }
  /** One ground's map, cropped to the drawing; the whole sheet opens on click. */
  | { blockType: 'map'; photo: Photo; full: string; note?: string }
  /** The grounds, grouped by club, or those of one club. */
  | { blockType: 'fonds'; intro?: string; club?: string; note?: string }
  | { blockType: 'missing'; label?: string; body: string }
)

export type PageDoc = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title: string; description: string }
}

/** One hunting ground, from its official page. Two grounds have the number 2, so `id` is only an order. */
export type Fond = {
  id: number
  nr: number
  slug: string
  name: string
  club: string
  clubSlug: string
  limits: [string, string][]
  official: string
  map: string
  /** The whole sheet; the same as `map` where only one size exists. */
  mapFull: string
  mapWidth: number
}

export type Site = { official: string; phone: string; phoneHref: string; email: string; address: string }
export type Nav = { items: MenuItem[]; cta: MenuLink }
