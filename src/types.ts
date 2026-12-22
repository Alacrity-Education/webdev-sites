/** Shapes of the files in content/, after src/data/site.ts has filled in addresses and dates. */
export type Lang = 'ro'

/** A photo linked from the guest house's website, or a changed copy in public/images/. */
export type Media = {
  id: string
  alt: string
  url: string
  width: number
  height: number
  /** Where the crop is centred, as in CSS object-position. */
  focus?: string
}
export type Action = { label: string; href: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: string
  slug: string
  title: string
  description: string
  lead?: string
  layout: Block[]
}
export type Phone = { label: string; number: string }
export type Site = {
  name: string
  /** The organisation's own website. */
  official: string
  officialLabel: string
  /** Day on which the official pages were read. */
  checked: string
  home: string
  logo: { src: string; width: number; height: number }
  address: string[]
  /** The company behind the guest house, one line each. */
  company: string[]
  mapUrl: string
  gps: string
  phones: Phone[]
  /** Which of `phones` the header shows. */
  headerPhone: number
  email: string
  notFound: Action[]
}
/** First and last day, as "2026-12-24". */
export type Period = { from: string; to: string }
/** The published rates. `prices` follows the order of `periods`. */
export type Rates = {
  periods: Period[]
  rows: { name: string; prices: number[] }[]
  note: string
  source: string
}
