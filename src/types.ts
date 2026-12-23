export type Lang = 'ro' | 'en'
export type Media = { id: number; alt: string; altEn: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[] }
/** One surface treatment. `coat` picks the drawing: the metal laid on the part, or `strip` and `film`. */
export type Treatment = {
  id: string
  name: string
  coat: 'nickel' | 'silver' | 'gold' | 'tin' | 'copper' | 'strip' | 'film'
  text: string
  use?: string
  /** Shown under the name in the short list on the front page. */
  short: string
}
export type Treatments = { useLabel: string; items: Treatment[] }
export type Contact = {
  legal: string
  phoneLabel: string
  phone: Action
  emailLabel: string
  email: string
  addressLabel: string
  address: string[]
  map: Action
  mailSubject: string
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  lang: Lang
  /** Address of the same page in the other language. */
  other: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
