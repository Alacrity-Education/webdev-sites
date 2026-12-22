/** A picture record from content/media/. */
export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  sizes?: { small?: { url: string; width: number } }
}

export type LinkItem = { label: string; href: string }

/** Paragraph (string, with [text](href), **bold** and _italic_), subheading or list. */
export type BodyPart = string | { h: string } | { list: string[] } | { quote: string }

export type DayHours = [open: string, close: string] | null

export type SpecialPeriod = { from: string; to: string; hours: DayHours }

export type Hours = {
  /** Monday first; null means no opening hours. */
  week: DayHours[]
  special: { title: string; note: string; href: string; source: string; periods: SpecialPeriod[] }
}

export type Site = {
  name: string
  shortName: string
  official: string
  catalog: { home: string; search: string }
  nav: LinkItem[]
  footer: { title: string; links: LinkItem[] }[]
  contact: {
    street: string
    city: string
    email: string
    phones: { label: string; number: string; tel: string }[]
    map: string
  }
  hours: Hours
}

export type AgendaItem = {
  title: string
  kind: string
  start: string
  end?: string
  time?: string
  /** Shown instead of the exact days when the library announced only months. */
  months?: string
  place?: string
  text: string
  href?: string
}
export type Agenda = { items: AgendaItem[] }

type Base<T extends string> = { blockType: T; id?: string; tone?: 'plain' | 'grey' | 'ink' }

export type HeroBlock = Base<'hero'> & {
  title: string
  text: string
  image: Media
  popular: { label: string; names: string[] }
}
export type HolidayBlock = Base<'holiday'>
export type AgendaBlock = Base<'agenda'> & {
  title: string
  intro?: string
  image?: Media
  caption?: string
  /** `upcoming` shows only what is on or coming; `all` adds the archive. */
  show: 'upcoming' | 'all'
  more?: LinkItem
}
export type StepsBlock = Base<'steps'> & {
  title: string
  intro?: string
  steps: { title: string; text: string }[]
  more?: LinkItem
}
export type FactsBlock = Base<'facts'> & {
  title: string
  items: { value: string; unit: string; text: string }[]
}
export type SplitBlock = Base<'split'> & {
  title: string
  body: BodyPart[]
  image: Media
  caption?: string
  flip?: boolean
  links?: LinkItem[]
}
export type RoomsBlock = Base<'rooms'> & {
  title: string
  intro?: string
  items: { title: string; text: string; image: Media; href?: string }[]
}
export type ProseBlock = Base<'prose'> & { title: string; body: BodyPart[]; links?: LinkItem[] }
export type RowsBlock = Base<'rows'> & {
  title: string
  intro?: string
  items: { title: string; meta?: string; text: string; links?: LinkItem[] }[]
}
export type TimelineBlock = Base<'timeline'> & {
  title: string
  items: { year: string; text: string }[]
}
export type NewsBlock = Base<'news'> & { title: string; intro?: string; limit?: number; /** Kinds of article to leave out. */ skip?: string[]; more?: LinkItem }
export type DocsBlock = Base<'docs'> & {
  title: string
  intro?: string
  items: { label: string; href: string; date?: string }[]
}
export type SearchBlock = Base<'search'> & { title: string; text: string }
export type BooksBlock = Base<'books'> & {
  title: string
  intro?: string
  items: { title: string; author: string }[]
}
export type ContactBlock = Base<'contact'>
export type PlaceholderBlock = Base<'placeholder'> & { text: string }

export type Block =
  | HeroBlock
  | HolidayBlock
  | AgendaBlock
  | StepsBlock
  | FactsBlock
  | SplitBlock
  | RoomsBlock
  | ProseBlock
  | RowsBlock
  | TimelineBlock
  | NewsBlock
  | DocsBlock
  | SearchBlock
  | BooksBlock
  | ContactBlock
  | PlaceholderBlock

export type Page = {
  id: number
  slug: string
  title: string
  /** Page heading; the home page has a hero block instead. */
  head?: { title: string; lead: string; image?: Media }
  layout: Block[]
  meta: { title: string; description: string }
}

export type Post = {
  id: number
  slug: string
  title: string
  kind: string
  /** Day the library published it, YYYY-MM-DD. */
  publishedAt: string
  /** When and where it happens or happened. */
  when?: string
  where?: string
  summary: string
  image?: Media
  body: BodyPart[]
  source: string
}
