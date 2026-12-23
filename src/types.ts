export type Media = { id: number; alt: string; url: string; width: number; height: number; srcSet?: string }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
export type Phone = Action & { name: string }
export type Contact = { name: string; phones: Phone[]; email: string; address: string; /** The date of the names and numbers. */ since: string }
/** One machine for hire. `group` is the id of a group in the same file. */
export type Item = { id: string; name: string; brand: string; note?: string; group: string; image: Media }
export type Range = { groups: { id: string; title: string }[]; items: Item[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
