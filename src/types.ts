export type Media = { id: number; alt: string; url: string; width: number; height: number; /** Enlarges the photo inside its frame, to hide a printed border. */ zoom?: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** A drawing from public/, on the blue first screen of the home page. */
  drawing?: string
  /** CSS object-position for the cropped photo. */
  focus?: string
  caption?: string
  actions?: Action[]
}
export type Shop = { id: string; name: string; address: string; phone: string; hours: { days: string; time: string }[]; note?: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
