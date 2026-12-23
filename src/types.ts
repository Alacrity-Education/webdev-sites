export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }

export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Links to the sections of a long page. */
  jump?: Action[]
  /** Home page: coffins side by side, from white to black. */
  wall?: { href: string; image: Media }[]
}

/** One model of the catalogue. `id` is the folder and number of its photo on tunef.ro. */
export type Model = {
  id: string
  name: string
  image: Media
  /** Smaller, cropped copy for the card; `image` then opens in the viewer. */
  thumb?: Media
  note?: string
  facts?: [string, string][]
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
