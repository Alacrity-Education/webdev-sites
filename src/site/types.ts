import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes. Pages: content/pages; facts used on every page: content/globals. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  focus?: string
  /** A poster or logo: show all of it instead of cropping. */
  fit?: 'contain'
  /** Smaller copies, only for the photos kept in public/images. */
  variants?: { url: string; width: number; height: number }[]
}
export type LinkItem = { label: string; href: string; note?: string }

export type Hero = {
  /** `home`: the photo inside the barn from the logo. Other pages: a dark header, with a photo if there is one. */
  type?: 'home'
  title: string
  kicker?: LinkItem
  /** A period, or "de Molière". */
  sub?: string
  lead?: string
  facts?: [string, string][]
  image?: Img
  caption?: string
  links?: LinkItem[]
}

/** `date` is ISO; `title` is the show; `show` and `project` are page slugs. */
export type EventItem = {
  date: string
  time: string
  title: string
  show?: string
  project: string
  place: string
  county?: string
  venue?: string
  premiere?: boolean
  facebook?: string
  map?: string
}
export type Card = { title: string; tag?: string; text?: string; href: string; image?: Img }

export type Block = { heading?: string; anchor?: string; tone?: 'tint' | 'red' | 'dark' } & (
  | { blockType: 'prose'; body: string[]; image?: Img; caption?: string; links?: LinkItem[] }
  | { blockType: 'figure'; image: Img; caption?: string }
  | { blockType: 'gallery'; images: Img[]; credit?: string }
  | { blockType: 'quote'; text: string; by?: string }
  | { blockType: 'quotes'; items: { text: string; by: string }[] }
  | { blockType: 'video'; image: Img; href: string; label: string }
  | { blockType: 'list'; intro?: string; items: string[]; links?: LinkItem[] }
  | { blockType: 'cards'; intro?: string; items: Card[]; links?: LinkItem[] }
  | { blockType: 'show'; synopsis: string[]; credits: [string, string[]][]; note?: string; poster?: Img; video?: string }
  | { blockType: 'awards'; items: [string, string][]; note?: string }
  | { blockType: 'events'; show?: string; project?: string; note?: string }
  | { blockType: 'season'; project: string; checked: string; body: string[]; stats: [string, string][]; source: LinkItem; image: Img }
  | { blockType: 'map'; intro?: string; links?: LinkItem[]; places?: boolean }
  | { blockType: 'calendar' }
  | { blockType: 'team'; intro?: string; people: { name: string; role: string; text?: string; image?: Img }[] }
  | { blockType: 'names'; intro?: string; items: [string, string][] }
  | { blockType: 'timeline'; intro?: string; items: { date: string; title: string; text: string[] }[] }
  | { blockType: 'links'; intro?: string; items: LinkItem[] }
  | { blockType: 'facts'; intro?: string; items: [string, string][]; note?: string }
  | { blockType: 'logos'; images: Img[] }
  | { blockType: 'legal'; body: string[] }
  | { blockType: 'columns'; items: { title: string; body: string[]; links?: LinkItem[] }[] }
  | { blockType: 'pager'; prev?: LinkItem; next?: LinkItem }
  | { blockType: 'missing'; body: string }
)

export type PageDoc = {
  id: number
  slug: string
  kind?: 'project' | 'show'
  title: string
  hero: Hero
  layout: Block[]
  meta: { title: string; description: string }
}

export type Site = { official: string; email: string; facebook: string; fiscal: string }
export type MapData = {
  width: number
  height: number
  /** `first` and `last` are the years of the first and last dated visit. */
  places: { name: string; county: string; x: number; y: number; years: number[]; shows: number }[]
  labels: { text: string; x: number; y: number }[]
}
export type Nav = { items: MenuItem[]; cta: MenuLink }
