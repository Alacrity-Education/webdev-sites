import type { Hours } from './dates'

export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  /** Numele lucrării sau al persoanei, arătat sub imagine. */
  title?: string
  /** Ce scrie sub titlu: meseria, anul. */
  note?: string
  /** Autorul fotografiei, așa cum îl numește site-ul muzeului. */
  credit?: string
}
export type Link = { label: string; href: string; note?: string }
export type Quote = { text: string; by: string }
export type Step = { year: string; text: string }

export type Prices = {
  title: string
  note?: string
  adult: string
  pupil: string
  senior: string
  photo?: string
  video?: string
  guide?: string
}

/** Un muzeu: content/locations/. Singurul loc pentru adresă, program, telefon și tarife. */
export type Location = {
  id: number
  order: number
  slug: string
  name: string
  short: string
  text: string
  lead: string
  address: string
  mapsQuery: string
  phone?: string
  phoneTodo?: string
  email?: string
  facebook?: string
  website?: Link
  week?: Hours['week']
  hoursTodo?: string
  prices?: Prices
  pricesTodo?: string
  image: Img
  sections: Section[]
  gallery?: { title: string; text?: string; images: Img[] }
  todo?: string
}
export type Section = {
  id?: string
  title: string
  body?: string[]
  list?: string[]
  quotes?: Quote[]
  steps?: Step[]
  image?: Img
  links?: Link[]
  source?: string
  todo?: string
}

export type SiteEvent = {
  id: number
  title: string
  start: string
  end?: string
  time?: string
  place?: string
  text: string
  source: string
}

export type Block =
  | { blockType: 'hero'; title: string; text: string; link: Link; image: Img }
  | { blockType: 'today' }
  | { blockType: 'museums'; title: string }
  | { blockType: 'feature'; title: string; text: string; link: Link; images: Img[] }
  | { blockType: 'quote'; text: string; by: string; link: Link; image: Img }
  | { blockType: 'events'; mode: 'latest' | 'all'; title: string; text?: string; link?: Link; id?: string }
  | ({ blockType: 'text' } & Partial<Section> & { tint?: boolean })
  | { blockType: 'tiles'; id?: string; title?: string; text?: string; images: Img[]; kind?: 'works' | 'people' | 'photos' }
  | { blockType: 'letters'; title: string; text: string; links: Link[] }
  | { blockType: 'roll'; title: string; text: string; years: { year: string; names: string[] }[]; link: Link }
  | { blockType: 'videos'; items: { title: string; when?: string; ids: string[] }[]; link: Link }
  | { blockType: 'hours' }
  | { blockType: 'prices' }
  | { blockType: 'contacts' }

export type PageDoc = {
  id: number
  slug: string
  title: string
  intro?: string
  layout: Block[]
  meta: { title?: string; description: string; image?: Img }
}
