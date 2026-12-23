/** `variants` exist only for photos that we resized; linked photos have one address. */
export type Media = { id: number; alt: string; url: string; width: number; height: number; variants?: { url: string; width: number }[] }
export type Photo = { image: Media; caption: string }
/** content/globals/contact.json */
export type Contact = {
  phone: string
  phoneHref: string
  email: string
  address: string[]
  map: string
  offer: string
}
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  image?: Media
  /** CSS object-position for the cropped photo. */
  focus?: string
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
