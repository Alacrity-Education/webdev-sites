export type Media = { id: number; alt: string; url: string; width: number; height: number; source?: string }
export type Action = { label: string; href: string }
export type Photo = { image: Media; caption?: string }
/** One of the six drawings in components/StationArt.tsx. */
export type Art = 'steam' | 'boiler' | 'heating' | 'cooling' | 'drinking' | 'waste'
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Home page only: the six uses of water treatment, along one pipe. */
  stations?: { art: Art; label: string; href: string }[]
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
