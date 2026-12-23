import type { DrawingName } from '@/components/Drawing'

export type Media = { id: number; alt: string; url: string; width: number; height: number; /** For a mark published with a wide empty margin. */ zoom?: number }
export type Action = { label: string; href: string }
export type Group = { title: string; href: string; text?: string; drawing: DrawingName }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  focus?: string
  actions?: Action[]
  /** Front page only: the product groups beside the title. */
  groups?: Group[]
}
export type Contact = { company: string; address: string[]; map: Action; phones: Action[]; email: string; facebook: string; form: string }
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
