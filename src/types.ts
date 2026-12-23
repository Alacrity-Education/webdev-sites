export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  thumb?: string
  /** Where object-fit: cover keeps the picture, for example "50% 20%". */
  focus?: string
}
export type Action = { label: string; href: string }
export type Fact = { label: string; text: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
export type Company = {
  name: string
  street: string
  place: string
  city: string
  /** The first number stands in the header. */
  phones: string[]
  email: string
  map: string
}
export type Person = { name: string; role: string; phone: string; offers?: string; photo?: Media }
export type Category = { key: string; slug: string; label: string; image: Media }

/** v: for sale (de vânzare), i: to let (de închiriat). */
export type Deal = 'v' | 'i'
/** One offer in content/listings/oferte.json. Short keys, because a page can carry 400 of them. */
export type Listing = {
  id: number
  /** title */
  t: string
  /** address on the agency's website, without the "+id" at the end */
  u: string
  /** photo file */
  i?: string
  /** zone, and town when it is not București */
  z?: string
  o?: string
  /** sale price and monthly rent, in euro */
  s?: number
  r?: number
  /** rooms, area in m², street front in m, floor */
  c?: number
  m?: number
  d?: number
  e?: string
  /** has its own page on this site */
  x?: true
}
export type Listings = { date: string; lists: Record<string, number[]>; items: Listing[] }
