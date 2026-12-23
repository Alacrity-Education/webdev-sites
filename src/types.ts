/** Shapes of the files in content/, after src/data/site.ts has filled in the addresses. */
export type Lang = 'ro'

export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Where the crop is centred, as in CSS object-position. */
  focus?: string
  /** The same photo at smaller widths. */
  variants?: { url: string; width: number }[]
}
export type Action = { label: string; href: string }
/** `from` and `until` are days in Romania ("2027-01-01") or moments ("2027-01-01T08:00"): the block shows from the first, and is gone at the second. */
export type Dated = { from?: string; until?: string }
export type Block = { blockType: string } & Dated & Record<string, unknown>
export type Page = {
  id: string
  slug: string
  title: string
  description: string
  lead?: string
  layout: Block[]
}
export type Phone = { label: string; number: string }
/** One of the company's businesses, with its own address and phones. The first phone is the one to call. */
export type Unit = {
  id: string
  name: string
  /** What people call about, beside the number in the header. */
  about: string
  /** The page, also the beginning of the addresses of its other pages. */
  href: string
  address: string
  mapUrl: string
  phones: Phone[]
  fax?: string
  emails: string[]
  /** The contact form on the official website. */
  form: string
}
export type Site = {
  name: string
  since: string
  official: string
  officialLabel: string
  home: string
  units: Unit[]
  notFound: Action[]
}
export type Course = { title: string; items: string[]; note?: string }
export type Menu = { id: string; name: string; price: number; date: string; pdf: string; summary: string }
export type Offer = {
  rates: { currency: string; valid: string; note: string; rows: { name: string; price: number }[] }
  menus: Menu[]
}
