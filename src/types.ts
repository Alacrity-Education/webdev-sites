/** Shapes of the files in content/, after src/data/site.ts has picked the language. */
export type Lang = 'ro' | 'en'
/** A text in content/. */
export type L = { ro: string; en?: string }

export type Media = {
  id: number
  alt: string
  /** The size shown in the viewer. */
  url: string
  width: number
  height: number
  /** Smaller sizes published by the organisation, for `srcset`. */
  variants?: { url: string; width: number }[]
}
export type Action = { label: string; href: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: string
  slug: string
  title: string
  /** Browser title, when it differs from the heading. */
  metaTitle?: string
  description: string
  lead?: string
  layout: Block[]
}
export type Phone = { label: string; number: string }
export type Site = {
  name: string
  languages: Lang[]
  /** The organisation's own website. */
  official: string
  officialLabel: string
  /** Day on which the official pages were read. */
  checked: string
  home: string
  logo: { src: string; light: string; width: number; height: number }
  address: string[]
  mapUrl: string
  phones: Phone[]
  /** Published only on the official English contact page. */
  fax: string
  faxNote: string
  /** Which of `phones` the header shows. */
  headerPhone: number
  emails: string[]
  notFound: Action[]
}
export type Price = { who: string; price: number }
export type Room = {
  id: string
  name: string
  href: string
  beds: string
  /** How many of them the house has. */
  count: string
  prices: Price[]
  note?: string
  photos: Media[]
}
export type Offer = {
  unit: string
  included: string
  excluded: string
  source: string
  confirm: string
  hall: { name: string; prices: Price[] }
  rooms: Room[]
  facilities: string[]
}
