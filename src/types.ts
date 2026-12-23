export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** Machines standing side by side, each at its own size at most. */
  products?: Media[]
  actions?: Action[]
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

export type Place = 'office' | 'horeca' | 'acasa'
/** The least consumption, in cups, from which a machine is lent. */
export type Minimum = { n: number; per: 'zi' | 'luna' }
export type Machine = {
  id: number
  slug: string
  name: string
  group: string
  where: Place[]
  image: Media
  short: string
  text: string[]
  specs: { label: string; value: string }[]
  features: { title: string; items: string[] }[]
  min?: Minimum
  /** Recommended size of the office. */
  people?: string
  video?: Action
}
export type MachineGroup = {
  id: number
  slug: string
  title: string
  short: string
  lead: string
  description: string
  text: string[]
  supply: Action
  /** Set when the group has no page of its own. */
  href?: string
}
/** Coffee with a photo per item, or a complementary product as plain lists. */
export type Range = {
  id: number
  slug: string
  title: string
  lead: string
  description: string
  image: Media
  note?: string
  order: string
  machines: Action[]
  items?: { name: string; image: Media; text: string; intensity?: number; facts: { label: string; value: string }[] }[]
  lists?: { title: string; note?: string; items: { code?: string; name: string }[] }[]
}
