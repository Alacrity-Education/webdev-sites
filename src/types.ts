export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** The home page: photo across the page, title under it. */
  wide?: boolean
  /** CSS object-position for the cropped photo. */
  focus?: string
  caption?: string
  actions?: Action[]
}
export type Photo = { image: Media; caption?: string }
export type EventDoc = { id: number; slug: string; date: string; title: string; text?: string; video?: string; cover?: Media; photos: Media[] }
export type EquipmentItem = { id: number; name: string; type: string; quantity: number; image: Media; specs: string[]; note?: string; missing?: string }
export type Category = { slug: string; label: string; short: string; text: string; groups: { title?: string; items: EquipmentItem[] }[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
