import type { Tile } from '@/components/Skyline'

export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** A smaller file for the grid; the viewer opens `url`. */
  thumb?: string
  /** Where object-fit: cover keeps the picture, for example "50% 20%". */
  focus?: string
}
export type Action = { label: string; href: string }
export type Fact = { label: string; text: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** The drawing beside the title on inner pages. */
  tile?: Tile
  /** The street on the home page. */
  skyline?: { tile: Tile; label: string; href: string }[]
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
export type Company = {
  name: string
  street: string
  place: string
  city: string
  /** The first number stands in the header. */
  phones: string[]
  email: string
  facebook: string
  youtube: string
  map: string
}
