export type Lang = 'hu' | 'ro'
export type Media = { id: number; alt: string; altHu: string; url: string; width: number; height: number; focus?: string }
export type Action = { label: string; href: string }
/** A plan view, drawn to scale. Sizes in millimetres, as in the company's tables. */
export type Drawing =
  | { kind: 'formwork'; width: number; length: number }
  | { kind: 'pillar'; width: number; length: number }
  | { kind: 'chimney'; width: number; length: number; inner: number }
  | { kind: 'wall'; width: number; length: number; cells: 4 | 6 | 2 }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  caption?: string
  actions?: Action[]
  /** Front page: the formwork sizes in a row, each a link to its line in the table. */
  sizes?: { width: number; length: number; label: string; href: string }[]
  note?: string
}
export type Phone = { label: string; href: string }
export type Contact = { phones: Phone[]; fax: string; email: string; web: Action; address: Record<Lang, string[]>; map: string; offerForm: Record<Lang, string> }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  lang: Lang
  slug: string
  /** Address of the same page in the other language. */
  alternate: string
  title: string
  hero: Hero
  layout: Block[]
  /** Ends with the phone numbers and the way to an offer. */
  ask?: boolean
  meta: { title?: string; description: string }
}
