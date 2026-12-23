import type { ArtProps } from '@/components/Art'

export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** Link to the page above this one. */
  back?: Action
  /** Drawing beside the text. The front page has its own. */
  art?: ArtProps
  actions?: Action[]
}
export type Phone = { label: string; href: string }
export type Place = { name: string; address: string[]; phones: Phone[]; map: string }
export type Contact = { email: string; phone: Phone; places: Place[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** Ends with the short invitation to ask for an offer. */
  offer?: boolean
  meta: { title?: string; description: string }
}
