import type { Media } from '@/payload-types'

export type Img = Media

/** content/locations/*.json: un muzeu sau o casă memorială din rețea. */
export type Location = {
  id: number
  order: number
  slug: string
  name: string
  /** Numele scurt din meniu, cu localitatea. */
  menuName: string
  /** Grupa din meniu, din lista de muzee și din subsol. */
  group: string
  place: string
  placeLong?: string
  /** Poziția în sistemul 1000 x 1078 din countyMap.ts. `side`: unde stă eticheta; `ly`: mută
   *  eticheta în sus sau în jos (px) lângă vecini; `second`: al doilea muzeu din același
   *  loc, care nu mai primește punct pe hartă. */
  map: { x: number; y: number; side: 'left' | 'right' | 'top'; ly?: number; second?: boolean }
  lead: string
  address: string
  mapsQuery: string
  phone: string
  phoneNote?: string
  /** Zilele în care e închis, ex. "luni și marți". */
  closed: string
  closedNote?: string
  /** Orarul rețelei nu se aplică (peștera). */
  noHours?: boolean
  hoursNote?: string
  tour?: string
  website?: { url: string; label: string }
  image?: Img
  imageMissing?: string
  see?: { title: string; text: string }[]
  sections?: {
    id?: string
    title: string
    body: string[]
    quote?: { text: string; by: string }
    image?: Img
    link?: LinkItem
    todo?: string
  }[]
  gallery?: Img[]
  missing?: string
  source: string
}

/** content/events/*.json */
export type SiteEvent = {
  id: number
  title: string
  /** ISO, ex. 2025-09-26 */
  start: string
  end?: string
  time?: string
  place: string
  text: string
  source: string
}

export type PageDoc = {
  id: number
  slug: string
  title: string
  /** Dacă există, pagina primește antet cu titlu și introducere. */
  intro?: string
  layout: Block[]
  meta: { title?: string; description?: string; image?: Img }
}

export type LinkItem = { label: string; href: string }

export type Block =
  | { blockType: 'hero'; title: string; text: string; link: LinkItem; image: Img }
  | { blockType: 'network'; title: string; text: string }
  | { blockType: 'seasons'; title: string; text?: string; link?: LinkItem }
  | { blockType: 'writers'; title: string; text: string; items: { slug: string; text: string }[] }
  | { blockType: 'locationList' }
  | { blockType: 'eventList'; mode: 'latest' | 'all'; title?: string }
  | {
      blockType: 'text'
      title?: string
      id?: string
      body?: string[]
      items?: { title: string; text: string }[]
      image?: Img
      links?: LinkItem[]
      /** Listă de linkuri, de obicei spre documente de pe site-ul anterior. */
      list?: (LinkItem & { note?: string })[]
      todo?: string
      /** Pune eticheta „… de pe site-ul anterior”, ex. "Date de contact preluate". */
      source?: string
    }
  | { blockType: 'timeline'; title: string; items: { year: string; text: string }[]; link?: LinkItem }
  | { blockType: 'audiences'; items: { title: string; text: string; link: LinkItem; image?: Img }[] }
  | { blockType: 'visitTable'; title: string; id?: string }
  | { blockType: 'tours'; title: string; id?: string; text: string }
  | {
      blockType: 'publications'
      title: string
      id?: string
      items: { title: string; by?: string; year?: string; text: string; href: string }[]
      link?: LinkItem
    }
  | { blockType: 'contact' }
