import type { MenuItem } from '@/components/SiteMenu'

/** A picture record from content/media/. Photos are linked from the library's own blog;
 *  two book covers are cropped copies in public/img.
 *  `whole`: a book cover, never cropped. */
export type Media = { id: number; alt: string; url: string; width: number; height: number; focus?: string; whole?: boolean }

export type LinkItem = { label: string; href: string }

/** Paragraph (string, with [text](href), **bold** and _italic_), subheading or list. */
export type BodyPart = string | { h: string } | { list: string[] }

export type { DayHours, Hours } from './dates'
import type { Hours } from './dates'

export type Site = {
  name: string
  official: LinkItem
  nav: MenuItem[]
  cta: { label: string; href: string }
  contact: {
    street: string
    building: string
    city: string
    map: string
    phone: LinkItem
    emails: LinkItem[]
    channels: LinkItem[]
  }
  hours: Hours
  hoursNote: string
}

type Base<T extends string> = { blockType: T; id?: string; tone?: 'plain' | 'tint' }

export type HeroBlock = Base<'hero'> & { title: string; text: string; image: Media; links: LinkItem[] }
/** Hours, card and address, right under the first screen. */
export type QuickBlock = Base<'quick'> & { permit: { title: string; body: BodyPart[]; link: LinkItem } }
export type FactsBlock = Base<'facts'> & {
  title: string
  intro?: string
  items: { value: string; text: string; href?: string }[]
  more?: LinkItem
}
export type SplitBlock = Base<'split'> & {
  title: string
  body: BodyPart[]
  image: Media
  caption?: string
  flip?: boolean
  links?: LinkItem[]
}
export type ProseBlock = Base<'prose'> & { title: string; body: BodyPart[]; links?: LinkItem[] }
export type CardsBlock = Base<'cards'> & {
  title: string
  intro?: string
  items: { id?: string; title: string; period?: string; body: BodyPart[] }[]
}
export type RowsBlock = Base<'rows'> & { title: string; intro?: string; items: { key: string; text: string }[]; links?: LinkItem[] }
export type PricesBlock = Base<'prices'> & {
  title: string
  intro?: string
  columns: string[]
  rows: string[][]
  note?: string
}
export type NewsBlock = Base<'news'> & { title: string; intro?: string; limit?: number; more?: LinkItem }
export type DocsBlock = Base<'docs'> & {
  title: string
  intro?: string
  /** Several short entries on a row. */
  compact?: boolean
  items: { label: string; href: string; note?: string }[]
}
export type ContactBlock = Base<'contact'>
export type PlaceholderBlock = Base<'placeholder'> & { text: string }

export type Block =
  | HeroBlock
  | QuickBlock
  | FactsBlock
  | SplitBlock
  | ProseBlock
  | CardsBlock
  | RowsBlock
  | PricesBlock
  | NewsBlock
  | DocsBlock
  | ContactBlock
  | PlaceholderBlock

export type Page = {
  id: number
  slug: string
  title: string
  /** Page heading; the home page has a hero block instead. */
  head?: { title: string; lead: string }
  layout: Block[]
  meta: { title: string; description: string }
}

export type Post = {
  id: number
  slug: string
  title: string
  /** Day the library published it, YYYY-MM-DD. */
  publishedAt: string
  summary: string
  images: Media[]
  body: BodyPart[]
  source: string
}
