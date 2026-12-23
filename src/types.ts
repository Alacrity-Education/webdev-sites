export type Media = { id: number; alt: string; url: string; width: number; height: number; full?: { url: string; width: number; height: number } }
export type Action = { label: string; href: string }
/** A photo of the portfolio: our crop for the grid, the company's own file when enlarged. */
export type Photo = { code: string; image: Media; caption: string }
export type Hero = { title: string; lead?: string; image?: Media; actions?: Action[]; index?: Action[] }
export type Contact = { name: string; phones: Action[]; address: string[]; map: Action }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
