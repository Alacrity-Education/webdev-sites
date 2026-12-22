import type { MenuItem } from '@/components/SiteMenu'
import type { Lang } from './i18n'

/** A value that may be missing in some languages: the centre does not publish everything in all three. */
export type Loc<V> = Partial<Record<Lang, V>>

/**
 * A picture record from content/media/. Photos are linked from the centre's own website. Those that
 * were too heavy are smaller copies in public/images/, listed under `variants`.
 */
export type Media = {
  id: number
  alt: Record<Lang, string>
  url: string
  width: number
  height: number
  focus?: string
  /** Posters and covers are shown whole, never cropped, on their own page. */
  poster?: boolean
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
  /** What each language version contains. */
  versions: { lang: Lang; text: string }[]
}

type Base<B extends string> = { blockType: B; id?: string; tone?: 'plain' | 'tint' }
type Titled = { title: string; intro?: string }

export type HeroBlock = Base<'hero'> & { title: string; text: string; image: Media; caption: string; links: LinkItem[] }
/** The things people look for first, in one row under the photo. */
export type StripBlock = Base<'strip'> & { items: { title: string; text: string; href: string }[] }
export type SplitBlock = Base<'split'> & { title: string; body: BodyPart[]; image: Media; caption?: string; flip?: boolean; links?: LinkItem[] }
export type ProseBlock = Base<'prose'> & { title: string; body: BodyPart[]; links?: LinkItem[] }
export type CardsBlock = Base<'cards'> & Titled & { items: { id?: string; title: string; body: BodyPart[] }[] }
export type RowsBlock = Base<'rows'> & Titled & { items: { id?: string; key: string; text: string }[]; links?: LinkItem[] }
/** Posts of the page's own language, newest first. `others` lists those published only in another language. */
export type NewsBlock = Base<'news'> & Titled & { limit?: number; more?: LinkItem }
export type OthersBlock = Base<'others'> & Titled & { limit?: number }
export type DocsBlock = Base<'docs'> & Titled & { items: { label: string; href: string; note?: string }[]; links?: LinkItem[] }
export type EventsBlock = Base<'events'>
export type CallsBlock = Base<'calls'> & Titled
export type BooksBlock = Base<'books'> & Titled & { group: string }
export type PublicDocsBlock = Base<'publicDocs'> & Titled & { kind: string }
/** Names with their town, in columns. */
export type NamesBlock = Base<'names'> & Titled & { groups: { title: string; items: [name: string, place: string][] }[]; links?: LinkItem[] }
export type VersionsBlock = Base<'versions'> & Titled
export type PlaceholderBlock = Base<'placeholder'> & { text: string }

export type Block =
  | HeroBlock | StripBlock | SplitBlock | ProseBlock | CardsBlock | RowsBlock | NewsBlock | OthersBlock | DocsBlock
  | EventsBlock | CallsBlock | BooksBlock | PublicDocsBlock | NamesBlock | VersionsBlock | PlaceholderBlock

export type Page = {
  id: string
  /** The same page in different languages has the same key. */
  key: string
  slug: string
  /** Page heading; the home page has a hero block instead. */
  head?: { title: string; lead: string }
  layout: Block[]
  meta: { title: string; description: string }
}

type PostText = {
  slug: string
  /** Day the centre published it, YYYY-MM-DD. */
  date: string
  title: string
  summary: string
  body: BodyPart[]
  images: Media[]
  source: string
}
/** `hu` and `ro` are there only if the centre published the item in that language. */
export type PostFile = { id: number; tag: string } & Loc<PostText>
export type Post = PostText & { id: number; tag: string; tagLabel: string; lang: Lang; langs: Lang[] }

export type EventItem = {
  start: string
  end?: string
  time?: string
  title: Loc<string>
  place: Loc<string>
  /** True if a later report by the organisers confirms that it took place. */
  report: boolean
  post?: number
  source?: Loc<string>
}
export type Call = {
  title: Loc<string>
  deadline: string
  deadlineNote?: Loc<string>
  who: Loc<string>
  prizes?: Loc<string>
  href: Loc<string>
}
export type Book = {
  group: string
  title: Loc<string>
  author?: string
  publisher: Loc<string>
  year: string
  price?: Loc<string>
  soldOut?: boolean
  cover?: { url: string; width: number; height: number }
  text: Loc<string>
}
export type PublicDoc = { date: string; kind: string; title: Loc<string>; page: Loc<number>; files?: string[] }
