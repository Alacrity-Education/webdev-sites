import type { Lang, Text } from '@/i18n'

export type Action = { label: string; href: string }
/** A photo from content/media, linked from ruady-service.ro. */
export type Media = { id: number; alt: Text; url: string; width: number; height: number }
/** One niche of the wall: a drawing from public/ and the service it stands for. */
export type Niche = { label: string; href: string; drawing: string }
export type Hero = {
  title: string
  lead?: string
  /** The wall of niches, on the two home pages only. */
  wall?: Niche[]
  /** The drawing of one service, on its page. */
  drawing?: string
  image?: Media
  actions?: Action[]
}
export type Company = {
  name: string
  street: string
  town: Text
  phones: { kind: 'phone' | 'mobile'; number: string; network?: string }[]
  emails: string[]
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
export type WithLang = { lang: Lang }
