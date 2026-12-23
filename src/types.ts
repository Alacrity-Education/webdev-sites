import type { DrawingName } from '@/components/Drawings'

export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Home page only: the number to call, in a red block beside the valve. */
  call?: { label: string; number: string; href: string }
  /** Under the red block: the other numbers. */
  also?: string
  /** The other pages: a small drawing beside the title. */
  drawing?: DrawingName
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
