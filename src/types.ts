/** Shapes of the files in content/, after src/data/site.ts has filled in addresses and dates. */
export type Lang = 'ro'

/** A photo linked from the firm's website, or a changed copy in public/images/. */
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
/** A restaurant, service or guest house with its own contact details. */
export type Unit = {
  id: string
  name: string
  page: string
  address: string[]
  /** What the map link searches for. */
  map: string
  phones: string[]
  email: string
  /** Date of the details, and what to check. */
  note: string
  }
export type Site = {
  name: string
  /** The organisation's own website. */
  official: string
  officialLabel: string
  /** Day on which the official pages were read. */
  checked: string
  home: string
  company: string
  address: string[]
  phone: string
  email: string
  units: Unit[]
  notFound: Action[]
}
