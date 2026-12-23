export type Action = { label: string; href: string }
export type Photo = { url: string; alt: string; width: number; height: number }
/** `objectives`: the two captions under the triangles of the front page, small one first. */
export type Hero = { title: string; lead?: string; actions?: Action[]; objectives?: { title: string; list: string[] }[] }
export type ServiceGroup = { title: string; image: Photo; items: { id: string; name: string }[] }
export type Phone = { value: string; href: string }
export type Contact = { legal: string; phones: Phone[]; email: string; address: string[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
