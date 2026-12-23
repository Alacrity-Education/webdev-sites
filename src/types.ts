import type { DrawingName } from '@/drawings'

export type Action = { label: string; href: string }

export type Hero = { title: string; lead?: string; drawing?: DrawingName; actions?: Action[] }

export type Block = { blockType: string } & Record<string, unknown>

export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
