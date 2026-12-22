export type Lang = 'ro' | 'hu'
export type Media = { id: number; alt: string; altHu: string; url: string; width: number; height: number; fit?: 'contain' }
export type Photo = { image: Media; caption: string }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** Link to the page above this one. */
  back?: Action
  image?: Media
  /** The photo runs whole under the text instead of beside it. */
  wide?: boolean
  caption?: string
  actions?: Action[]
}
export type Contact = { name: string; phone: { label: string; href: string }; email: string; person: string; address: string[]; seat: string; register: string; vat: string; facebook: string; mapEmbed: string; mapLink: string }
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
  /** Ends with the short invitation to ask for an offer. */
  offer?: boolean
  meta: { title?: string; description: string }
}
