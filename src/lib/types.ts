import type { MenuItem } from '@/components/SiteMenu'
import type { Lang } from './i18n'

/**
 * A picture record from content/media/. Photos are linked from the library's own blog. Those that
 * had to be cropped are files in public/images/, listed under `variants`.
 */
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

export type HeroBlock = Base<'hero'> & { title: string; text: string; image: Media; links: LinkItem[] }
/** The three things people look for first, in one row under the photo. */
export type StripBlock = Base<'strip'> & { items: { title: string; text: string; link?: LinkItem }[] }
export type SplitBlock = Base<'split'> & {
  title: string
  body: BodyPart[]
  image: Media
  caption?: string
  flip?: boolean
  links?: LinkItem[]
}
export type ProseBlock = Base<'prose'> & { title: string; body: BodyPart[]; links?: LinkItem[] }
export type CardsBlock = Base<'cards'> & { title: string; intro?: string; items: { id?: string; title: string; body: BodyPart[] }[] }
export type RowsBlock = Base<'rows'> & { title: string; intro?: string; items: { key: string; text: string }[]; links?: LinkItem[] }
/** Posts, newest first; `tag` keeps one kind. */
export type NewsBlock = Base<'news'> & { title: string; intro?: string; limit?: number; tag?: string; more?: LinkItem }
export type DocsBlock = Base<'docs'> & { title: string; intro?: string; items: { label: string; href: string; note?: string }[] }
/** Most read books: the newest list, or every list transcribed from the posters. */
export type TopBlock = Base<'top'> & { title: string; intro?: string; latest?: boolean; more?: LinkItem }
/** Titles of all posts on the library's blog, by year; `only: "top"` keeps the monthly lists. */
export type ArchiveBlock = Base<'archive'> & { title: string; intro?: string; only?: 'top' }
export type PlaceholderBlock = Base<'placeholder'> & { text: string }

export type Block =
  | HeroBlock
  | StripBlock
  | SplitBlock
  | ProseBlock
  | CardsBlock
  | RowsBlock
  | NewsBlock
  | DocsBlock
  | TopBlock
  | ArchiveBlock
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

export type TopList = { id: string; label: Record<Lang, string>; books: [author: string, title: string][]; poster: string; source: string }
export type ArchiveEntry = { date: string; title: string; path: string }
