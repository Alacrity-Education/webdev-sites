import type { MenuItem } from '@/components/SiteMenu'
import type { Season } from './dates'
import type { Lang } from './i18n'

export type Text3 = Record<Lang, string>

/**
 * A picture record from content/media/. Photos are linked from the museum's own website, which
 * keeps most of them at two widths (`variants`). Resized copies are files in public/images/.
 */
export type Media = {
  id: number
  alt: Text3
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
  /** Short lines at the top of the footer. */
  about: string[]
}

/** Facts used on several pages, kept once: content/globals/museum.json. */
export type Museum = {
  seasons: Season[]
  closed: Text3
  tickets: { label: Text3; price: Text3 }[]
  extras: { label: Text3; price: Text3 }[]
  places: { id: string; name: Text3; address: Text3; phone?: string; email?: string; note?: Text3; map?: string }[]
  facebook: string
}

/** Temporary exhibitions: content/globals/exhibitions.json. `key` is also the key of its page. */
export type Exhibition = {
  key: string
  start: string
  end: string
  title: Text3
  summary: Text3
  place: Text3
  /** Hours printed on the exhibition's own poster, when they differ. */
  hours?: Text3
  poster: Media
}

type Base<B extends string> = { blockType: B; id?: string; tone?: 'plain' | 'tint' }

export type HeroBlock = Base<'hero'> & { title: string; text: string; image: Media; links: LinkItem[] }
/** Open now, tickets and address, in one row under the photo. */
export type StripBlock = Base<'strip'> & { hours: { title: string; link: LinkItem }; items: { title: string; text: string; link?: LinkItem }[] }
export type ExhibitionsBlock = Base<'exhibitions'> & { title: string; intro?: string; links?: LinkItem[] }
/** Dates, place and poster of one exhibition, then its text. */
export type ExhibitionBlock = Base<'exhibition'> & { key: string; body: BodyPart[]; photo?: Media; links?: LinkItem[] }
export type SplitBlock = Base<'split'> & { title: string; body: BodyPart[]; image: Media; caption?: string; flip?: boolean; links?: LinkItem[] }
export type ProseBlock = Base<'prose'> & { title: string; body: BodyPart[]; links?: LinkItem[] }
export type CardsBlock = Base<'cards'> & {
  title?: string
  intro?: string
  items: { id?: string; title: string; body: BodyPart[]; image?: Media; href?: string; more?: LinkItem }[]
  links?: LinkItem[]
}
export type RowsBlock = Base<'rows'> & { title: string; intro?: string; items: { key: string; text: string | string[] }[]; links?: LinkItem[] }
export type DocsBlock = Base<'docs'> & { title: string; intro?: string; items: { label: string; href?: string; note?: string }[]; links?: LinkItem[] }
export type HoursBlock = Base<'hours'> & { title: string; intro?: string; note?: string }
export type TicketsBlock = Base<'tickets'> & { title: string; intro?: string; extras: string; note?: BodyPart[] }
export type PlacesBlock = Base<'places'> & { title: string; intro?: string; map: string }
export type GalleryBlock = Base<'gallery'> & { title?: string; images: Media[] }
/** Titles from one of the archives in content/globals/archives.json. */
export type ArchiveBlock = Base<'archive'> & { title: string; intro?: string; list: string; links?: LinkItem[] }
export type PlaceholderBlock = Base<'placeholder'> & { items: string[] }

export type Block =
  | HeroBlock
  | StripBlock
  | ExhibitionsBlock
  | ExhibitionBlock
  | SplitBlock
  | ProseBlock
  | CardsBlock
  | RowsBlock
  | DocsBlock
  | HoursBlock
  | TicketsBlock
  | PlacesBlock
  | GalleryBlock
  | ArchiveBlock
  | PlaceholderBlock

export type Page = {
  id: string
  /** The same page in every language has the same key. */
  key: string
  slug: string
  /** Page heading; the home page has a hero block instead. */
  head?: { title: string; lead?: string }
  layout: Block[]
  meta: { title: string; description: string }
}
