/** Shapes of the files in content/, after src/data/site.ts has picked the language. */
export type Lang = 'ro' | 'en'
/** A text in content/. `en` may be missing on a site with one language. */
export type L = { ro: string; en?: string }

export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Pixels to hide on every side: the photos published by the organisation can have a drawn frame. */
  trim?: number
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
  /** Which of `phones` the header shows. */
  headerPhone: number
  email: string
  notFound: Action[]
}
export type Offer = {
  rates: {
    currency: string
    source: string
    note: string
    rows: { name: string; price: number }[]
  }
  lists: Record<string, string[]>
}
