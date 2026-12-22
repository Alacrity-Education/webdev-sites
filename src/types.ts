export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** A product photo on white, beside the text. */
  image?: Media
  /** The home page: the drawn roof with a choice of profile and colour. */
  roof?: boolean
  actions?: Action[]
}
export type Place = { id: string; title: string; lines: string[]; phone: string; map: string }
export type Contact = { places: Place[] }
export type Dealer = { town: string; name: string; address: string[]; phones: string[]; web?: string }
export type CountyName = { slug: string; name: string }
export type Rep = { name: string; phone: string; email: string; counties: CountyName[] }
export type County = CountyName & { rep: number | null; dealers: Dealer[] }
export type Network = { date: string; reps: Rep[]; counties: County[] }
export type Shape = CountyName & { x: number; y: number; d: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
