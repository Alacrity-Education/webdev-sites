import type { MenuItem } from '@/components/SiteMenu'
import type { DayHours } from './dates'
import type { Lang } from './i18n'

/** A picture record from content/media/, linked from the library's own website. `variants` are smaller copies that website serves. */
export type Media = {
  id: number
  alt: Record<Lang, string>
  url: string
  width: number
  height: number
  focus?: string
  variants?: { url: string; width: number }[]
}

export type LinkItem = { label: string; href: string }

/** Paragraph (string, with [text](href), **bold** and _italic_), subheading or list. */
export type BodyPart = string | { h: string } | { list: string[] }

export type Site = {
  official: LinkItem
  nav: MenuItem[]
  cta: LinkItem
  /** Two or three short lines at the top of the footer. */
  about: string[]
}

type Base<B extends string> = { blockType: B; id?: string; tone?: 'plain' | 'tint' }

export type HeroBlock = Base<'hero'> & { title: string; text: string; image: Media }
/** Holiday hours, the usual week and, with `sections`, the hours of every section. */
export type HoursBlock = Base<'hours'> & { title: string; intro?: string; holidayTitle: string; holidayNote: string; weekTitle: string; weekNote: string; sections?: { title: string; note: string }; links?: LinkItem[] }
export type CatalogBlock = Base<'catalog'> & { title: string; body: BodyPart[] }
export type EventsBlock = Base<'events'> & { title: string; intro?: string; none: string; body?: BodyPart[]; more?: LinkItem }
/** Large figures, each from the source named under them. */
export type FactsBlock = Base<'facts'> & { title: string; items: { value: string; label: string }[]; source: string }
export type SplitBlock = Base<'split'> & {
  title: string
  body: BodyPart[]
  image: Media
  caption?: string
  flip?: boolean
  links?: LinkItem[]
}
export type ProseBlock = Base<'prose'> & { title: string; body: BodyPart[]; links?: LinkItem[] }
export type CardsBlock = Base<'cards'> & { title: string; intro?: string; items: { id?: string; title: string; body: BodyPart[]; image?: Media; contain?: boolean; link?: LinkItem }[] }
export type RowsBlock = Base<'rows'> & { title: string; intro?: string; items: { key: string; text: string }[]; links?: LinkItem[] }
/** Posts, newest first; `tag` keeps one kind. */
export type NewsBlock = Base<'news'> & { title: string; intro?: string; limit?: number; tag?: string; more?: LinkItem }
export type DocsBlock = Base<'docs'> & { title: string; intro?: string; items: { label: string; href: string; note?: string }[] }
export type PlaceholderBlock = Base<'placeholder'> & { text: string }

export type Block =
  | HeroBlock
  | HoursBlock
  | CatalogBlock
  | EventsBlock
  | FactsBlock
  | SplitBlock
  | ProseBlock
  | CardsBlock
  | RowsBlock
  | NewsBlock
  | DocsBlock
  | PlaceholderBlock

export type Page = {
  id: string
  /** The same page in both languages has the same key. */
  key: string
  slug: string
  /** Page heading; the home page has a hero block instead. */
  head?: { title: string; lead: string }
  layout: Block[]
  meta: { title: string; description: string }
}

type PostText = { slug: string; title: string; summary: string; body: BodyPart[] }
type PostBase = {
  id: number
  /** Day the library published it, YYYY-MM-DD. */
  publishedAt: string
  tag: string
  images: Media[]
  source: string
}
export type PostFile = PostBase & Record<Lang, PostText>
export type Post = PostBase & PostText & { tagLabel: string }

export type LibraryHours = {
  week: DayHours[]
  special: { date: string; hours: DayHours }[]
  sections: { id: string; name: Record<Lang, string>; floor: Record<Lang, string>; hours: [string, string] }[]
}

export type EventText = { title: string; text: string }
export type EventFile = { id: string; date: string; time: string; image?: Media; source: string } & Record<Lang, EventText>
