export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
}
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; shelf?: { n: number; cover: Media; href: string }[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
