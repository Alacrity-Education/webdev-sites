export type Action = { label: string; href: string }
/** `scene` picks the part of the drawing shown beside the title. */
export type Hero = { title: string; lead?: string; actions?: Action[]; scene?: 'cladire' | 'paza' | 'curatenie' }
export type Contact = { legal: string; phone: { value: string; href: string }; fax: string; email: string; address: string[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
