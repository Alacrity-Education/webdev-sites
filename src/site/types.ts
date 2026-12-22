import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes. Pages: content/pages, hunting grounds: content/fonds,
 *  facts used on every page: content/globals/site.json. */
export type LinkItem = { label: string; href: string; note?: string }

export type Hero = {
  /** The front page stands on the drawing of the marsh; a ground's page shows its number. */
  type?: 'home'
  number?: number
  title: string
  lead?: string
  links?: LinkItem[]
}

export type Block = { heading?: string; anchor?: string; tint?: boolean } & (
  | { blockType: 'prose'; body: string[]; links?: LinkItem[] }
  | { blockType: 'cards'; intro?: string; items: { title: string; text?: string; href: string }[] }
  | { blockType: 'links'; intro?: string; items: LinkItem[] }
  | { blockType: 'table'; intro?: string; head: string[]; rows: string[][]; note?: string; links?: LinkItem[] }
  | { blockType: 'facts'; intro?: string; items: [string, string][]; note?: string }
  | { blockType: 'fonds'; intro?: string; full?: boolean; note?: string; links?: LinkItem[] }
  | { blockType: 'shops'; intro?: string }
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

/** One hunting ground, from its official sheet. Areas in hectares. */
export type Fond = {
  id: number
  slug: string
  name: string
  total: number
  water: number
  forest: number
  arable: number
  pasture: number
  unproductive: number
  north: string
  east: string
  south: string
  west: string
  official: string
  /** Number of photos on the official sheet. */
  photos: number
  /** Papers of the local group, published on the official page of the ground. */
  documents?: { label: string; href: string; note?: string }[]
}

export type Site = {
  official: string
  checked: string
  phone: string
  phoneHref: string
  email: string
  address: string
  shops: { name: string; address: string; map: string; phones: { label: string; href: string }[]; note?: string }[]
}
export type Nav = { items: MenuItem[]; cta: MenuLink }
