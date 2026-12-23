export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Photo = { image: Media; caption?: string; focus?: string }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; photo?: Photo }
export type Contact = { name: string; legal: string; mobile: Action; landline: Action; email: string; address: string[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
