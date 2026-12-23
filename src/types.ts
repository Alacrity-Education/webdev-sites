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
export type Lang = 'ro' | 'es'
export type Action = { label: string; href: string }
export type Fact = { label: string; text: string }
export type Hero = { title: string; lead?: string; map?: boolean; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
/** A plot of land on offer: one file in content/plots/, one page under /terenuri. */
export type Plot = {
  id: number
  slug: string
  name: string
  code: string
  county: County
  /** m² */
  area: number
  /** €/m² */
  /** €/m² from the list of plots; without it: "Preț la telefon" */
  price?: number
  kind: 'industrial' | 'residential'
  use: string
  useEs: string
  /** One line for the lists. */
  short: string
  intro: string
  rows: Fact[]
  utilities: Fact[]
  photos: Media[]
  photoNote?: string
  /** "46.5626,23.8809" */
  gps: string
  docs: Action[]
  /** Blocks shown after the technical data. */
  more?: Block[]
}
export type County = 'Cluj' | 'Bihor' | 'Arad' | 'Ilfov'
export type Company = {
  name: string
  street: string
  city: string
  phone: string
  fax: string
  email: string
  map: string
  form: string
}
