export type Media = { id: number; alt: string; url: string; width: number; height: number }
/** `name` is the model or the place, `detail` the published size, material or brand. */
export type Photo = { image: Media; name: string; detail?: string }
export type Action = { label: string; href: string }
export type Phone = { label: string; number: string; href: string }
/** content/globals/contact.json */
export type Contact = { phones: Phone[]; email: string; address: string; town: string; map: string; week: ([string, string] | null)[] }
/** One tile of the wall on the home page. */
export type Tile = Action & { image: Media; focus?: string; wide?: boolean }
export type Hero = { title: string; lead?: string; actions?: Action[]; tiles?: Tile[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
