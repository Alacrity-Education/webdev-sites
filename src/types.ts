export type Media = { id: number; alt: string; url: string; width: number; height: number; /** A 768 px copy. */ small?: string; /** Shown whole instead of cropped. */ fit?: 'contain' }
export type Photo = { image: Media; caption: string }
export type Action = { label: string; href: string; /** Outlined even when it comes first. */ quiet?: boolean }
export type Hero = {
  title: string
  lead?: string
  /** Link to the page above this one. */
  back?: Action
  actions?: Action[]
  image?: Media
}
type Phone = { label: string; href: string }
export type Contact = {
  name: string
  address: string[]
  phone: Phone
  mobiles: Phone[]
  email: string
  register: string
  vat: string
  bank: string
  account: string
  mapLink: string
  form: string
}
/** One PVC window series. Cards, the comparison and the series' own page read the same figures. */
export type Series = {
  id: string
  name: string
  href: string
  short: string
  image: Media
  depth: string
  chambers: string
  seals?: string
  uf?: string
  glass: string
  packs: string
  extra?: { label: string; value: string }[]
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** Ends with the short invitation to call or ask for an offer. */
  ask?: boolean
  meta: { title?: string; description: string }
}
