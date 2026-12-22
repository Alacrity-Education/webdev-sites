import type { MenuItem, MenuLink } from './SiteMenu'

/** Content shapes of this site. Pages: content/pages, events: content/events, facts: content/globals/society.json. */
export type Img = { id: number; url: string; alt: string; width: number; height: number; /** What to keep when cropped, as an object-position. */ focus?: string }
export type LinkItem = { label: string; href: string; note?: string }
export type Meta = { title: string; description: string }

export type Hero = {
  /** The front page puts its photo beside a navy panel; every other page has the plain header. */
  type?: 'home'
  kicker?: string
  title: string
  lead?: string
  image?: Img
  caption?: string
  links?: LinkItem[]
}

type Section = { heading?: string; anchor?: string; /** One flat navy section per page at most. */ tone?: 'bleu' }

export type Block = Section &
  (
    | {
        blockType: 'prose'
        body: string[]
        image?: Img
        caption?: string
        links?: LinkItem[]
        /** Shows the picture whole, at its own proportions. */
        portrait?: boolean
      }
    | { blockType: 'next' }
    | { blockType: 'contact' }
    | { blockType: 'eclipse'; intro?: string }
    | { blockType: 'events'; intro?: string; years?: number[]; link?: LinkItem }
    | { blockType: 'cards'; intro?: string; items: { title: string; text: string; href: string; image: Img }[] }
    | { blockType: 'facts'; intro?: string; items: { value: string; label: string }[]; link?: LinkItem }
    | { blockType: 'details'; items: { label: string; value: string }[]; links?: LinkItem[] }
    | { blockType: 'columns'; intro?: string; columns: { title: string; items: string[] }[] }
    | { blockType: 'timeline'; intro?: string; items: { date: string; title?: string; text: string }[] }
    | { blockType: 'gallery'; intro?: string; items: { image: Img; caption: string }[] }
    | { blockType: 'covers'; intro?: string; items: { label: string; href: string; image: Img }[] }
    | { blockType: 'people'; intro?: string; items: { name: string; role: string; image: Img }[] }
    | { blockType: 'list'; intro?: string; items: string[] }
    | { blockType: 'links'; intro?: string; items: LinkItem[] }
    | { blockType: 'table'; intro?: string; head: string[]; rows: string[][] }
    | { blockType: 'missing'; body: string }
  )

export type PageDoc = { id: number; slug: string; title: string; hero: Hero; layout: Block[]; meta: Meta; updatedAt: string }

export type EventDoc = {
  id: number
  slug: string
  title: string
  /** ISO dates, both inclusive. */
  start: string
  end: string
  place: string
  summary?: string
  /** A page here, or the official page. Without either the event is only a line. */
  href?: string
  /** The official calendar only announced it: "details soon", and nothing since. */
  announcedOnly?: boolean
}

export type Society = {
  name: string
  short: string
  motto: string
  logo: string
  official: string
  postal: string[]
  emails: { label: string; address: string }[]
  facebook: string
}
export type Nav = { items: MenuItem[]; cta: MenuLink }
