/** Shapes of the files in content/, after src/data/site.ts has picked the language. */
export type Lang = 'ro'
/** A text in content/, when it is not a plain string. */
export type L = { ro: string }

export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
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
export type Phone = { number: string }
export type Site = {
  name: string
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
  /** Which of `phones` the header shows. */
  headerPhone: number
  email: string
  /** The company that runs the place, as its own website gives it. */
  company: string
  notFound: Action[]
}
/** A dated offer. Status ("se apropie", "încheiată") is worked out in the browser: src/lib/offers.ts. */
export type SpecialOffer = {
  id: string
  title: string
  /** First and last day, YYYY-MM-DD. */
  from: string
  to: string
  /** A package with a fixed arrival day, not a period to choose from. */
  fixed?: boolean
  /** Published deadline for paying the balance. */
  due?: string
  price: string
  per: string
  summary: string
  program?: { date: string; items: string[] }[]
  details: { term: string; text: string }[]
  image: Media
  pdf: string
  published: string
}
export type Offer = {
  rates: {
    currency: string
    source: string
    note: string
    columns: string[]
    rows: { name: string; prices: number[] }[]
  }
  offers: SpecialOffer[]
  lists: Record<string, string[]>
}
