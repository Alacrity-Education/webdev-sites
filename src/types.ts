export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; tone?: 'lift' | 'print'; actions?: Action[] }
export type Block = { blockType: string } & Record<string, unknown>
export type ProductGroup = { title: string; items: string[] }
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
