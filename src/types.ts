export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption: string }
/** content/globals/materials.json. An item without its own page links to its place in /materiale. */
export type Materials = { items: { id: string; title: string; href: string; lines?: string[]; note?: string }[] }
/** content/globals/contact.json. `x`, `y` are positions on public/harta.svg, in percent. */
export type Contact = {
  phone: string
  phoneHref: string
  email: string
  form: string
  offer: string
  depots: { name: string; address: string; hint: string; lat: number; lon: number; x: number; y: number }[]
  hours: { days: string; time: string }[]
  hoursNote: string
  mapNote: string
  labels: { text: string; x: number; y: number; turn?: number }[]
}
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
  caption?: string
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
