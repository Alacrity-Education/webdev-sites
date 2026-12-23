import type { SymbolName } from '@/components/Symbols'

export type Action = { label: string; href: string }
export type Service = { symbol: SymbolName; name: string; text: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Home page only: the wiring diagram whose four circuits lead to the services. */
  circuits?: Service[]
  /** Service pages: the end of that service's circuit in the diagram. */
  symbol?: SymbolName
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
