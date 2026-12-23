export type Media = { id: number; alt: string; url: string; width: number; height: number; /** The 768 px copy on the same server. */ small?: string; /** Shown whole instead of cropped. */ fit?: 'contain' }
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
  mobile: Phone
  email: string
  billing: string
  hours: string
  hoursNote: string
  seat: string
  register: string
  vat: string
  mapLink: string
  calculator: string
}
/** One window system. Everything the site says about it comes from here: cards, comparison and its own page. */
export type System = {
  id: string
  name: string
  href: string
  short: string
  profile: string
  chambers: number
  depth: number
  grade: string
  thermal: string
  sound: string[]
  glazing: string[]
  pack: string
  steel: string[]
  seals: string
  hardware: string
  burglary: string
  warranty: string
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** Ends with the short invitation to use the calculator or call; "phone" for a system the calculator does not offer. */
  ask?: boolean | 'phone'
  meta: { title?: string; description: string }
}
