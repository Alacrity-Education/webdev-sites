import type { DrawingName } from '@/drawings'

export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }

export type Hero = {
  title: string
  lead?: string
  /** Title and address of the page this one belongs to. */
  parent?: Action
  drawing?: DrawingName
  /** Says what the drawing shows, under it. */
  caption?: string
  actions?: Action[]
}

export type Block = { blockType: string } & Record<string, unknown>

export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  /** Pages of picoral.ro the facts come from, listed at the end of the page. */
  sources?: Action[]
  meta: { title?: string; description: string }
}
