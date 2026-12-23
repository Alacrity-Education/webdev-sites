export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** The part to show, in the photo's own pixels: left, top, width, height. */
  crop?: [number, number, number, number]
}
export type Action = { label: string; href: string }

export type Hero = {
  title: string
  lead?: string
  /** Title and address of the page this one belongs to. */
  parent?: Action
  photo?: Media
  /** Home page only: a row of garments from edge to edge. */
  photos?: Media[]
  /** `wide`: under the text. `portrait`: beside it, narrow. Otherwise beside it, 3 to 2. */
  shape?: 'wide' | 'portrait'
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
