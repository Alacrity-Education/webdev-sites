export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption: string; focus?: string }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; image?: Media; focus?: string; caption?: string; actions?: Action[]; trail?: Action[] }
export type Phone = { label: string; href: string }
export type Contact = { phone: Phone; phones: (Phone & { kind: string })[]; email: string; address: string; town: string; hours: string; map: Action; form: Action; facebook: Action }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** Ends with the short invitation to ask for a price; a string replaces its usual text. */
  offer?: boolean | string
  meta: { title?: string; description: string }
}
