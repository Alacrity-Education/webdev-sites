import type { DrawingId } from '@/components/Drawing'

export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Contact = {
  name: string
  phones: { label: string; href: string }[]
  fax: { label: string; href: string }
  email: string
  /** The company lists both under "Punct de lucru". */
  places: { street: string; area: string; map: string }[]
}
export type Range = { id: DrawingId; title: string }
export type Block =
  | { blockType: 'about'; title: string; text: string[]; link: Action }
  | { blockType: 'ranges' | 'contact' | 'message' }
  | { blockType: 'text'; text: string[] }
  | { blockType: 'placeholder'; text: string }
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
