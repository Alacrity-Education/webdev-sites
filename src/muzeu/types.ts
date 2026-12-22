/** Content shapes of this site. Pages: content/pages, events: content/events, facts: content/globals/museum.json. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  sizes?: { small?: { url: string; width: number; height: number } }
}
export type Meta = { title: string; description: string; image?: Img | null }
export type LinkItem = { label: string; href: string; note?: string }

export type Hero = {
  type: 'home' | 'image' | 'plain' | 'room'
  kicker?: string
  title: string
  lead?: string
  /** Large date shown on the rooms of the permanent exhibition. */
  date?: string
  image?: Img
  caption?: string
  links?: LinkItem[]
}

export type Section = { heading?: string; anchor?: string; tone?: 'alb' | 'piatra' | 'negru' | 'rosu' | 'verde' }

export type Block = Section &
  (
    | { blockType: 'visit' }
    | { blockType: 'locations'; intro?: string }
    | { blockType: 'tariffs' }
    | { blockType: 'circuit'; intro?: string; current?: string; link?: LinkItem }
    | { blockType: 'prose'; body: string[]; aside?: string[]; image?: Img; caption?: string; links?: LinkItem[]; portrait?: boolean }
    | { blockType: 'facts'; intro?: string; items: { value: string; label: string }[]; image?: Img; link?: LinkItem }
    | { blockType: 'events'; intro?: string; limit?: number; link?: LinkItem }
    | { blockType: 'collections'; intro?: string; link?: LinkItem }
    | { blockType: 'timeline'; intro?: string; items: { date: string; title?: string; text: string }[] }
    | { blockType: 'gallery'; intro?: string; items: { image: Img; caption: string }[]; layout?: 'plans' }
    | { blockType: 'workshops'; intro?: string; items: Workshop[] }
    | { blockType: 'list'; intro?: string; items: string[]; ordered?: boolean }
    | { blockType: 'links'; intro?: string; items: LinkItem[] }
    | { blockType: 'table'; intro?: string; head: string[]; rows: string[][] }
    | { blockType: 'notice'; body: string[] }
    | { blockType: 'missing'; body: string }
  )

export type Workshop = {
  title: string
  type: 1 | 2
  grades: string
  duration: string
  max: string
  text: string
  place?: string
  contact?: string
}

export type PageDoc = { id: number; slug: string; title: string; hero: Hero; layout: Block[]; meta: Meta; updatedAt: string }

export type EventDoc = {
  id: number
  slug: string
  title: string
  kind: string
  /** ISO dates. `end` only for things that last more than a day. */
  start: string
  end?: string
  /** The dates as a reader sees them. */
  when: string
  place?: string
  summary: string
  /** Without a body the event is only a line in the archive, linked to its source. */
  body?: string[]
  aside?: string[]
  image?: Img
  source: string
}

export type Room = { slug: string; date: string; title: string; text: string; image: Img }
export type Collection = { slug: string; title: string; count: number; countLabel: string; text: string; image: Img }
export type Fee = { label: string; price: string }
export type Location = {
  id: string
  name: string
  address: string
  map: string
  hours: string
  hoursKnown: boolean
  text: string
  href: string
  fees: Fee[]
  guide: Fee
}
export type Museum = {
  name: string
  official: string
  checked: string
  phone: string
  phoneHref: string
  email: string
  facebook: string
  hours: { days: string; open: string; closes: string; lastEntry: string; closed: string }
  comboTicket: { price: string; text: string }
  locations: Location[]
  otherFees: Fee[]
  rentFees: Fee[]
  free: string[]
  rooms: Room[]
  collections: Collection[]
}
export type Nav = { items: (LinkItem & { children?: LinkItem[] })[] }
export type FooterData = { columns: { title: string; links: LinkItem[] }[] }
