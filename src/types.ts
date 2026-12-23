export type Action = { label: string; href: string }
/** The parts of the drawing: installation (lamps, switch, socket), main distribution board, alarm. */
export type Art = 'lamp' | 'board' | 'alarm'
export type Hero = {
  title: string
  lead?: string
  /** Home page only: the firm's activities, listed beside the drawing of the house. */
  activities?: { label: string; items: (Action & { art: Art })[] }
  actions?: Action[]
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
