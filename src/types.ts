export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** A drawing from public/, under the title on the home page. */
  drawing?: string
  actions?: Action[]
}
export type Company = { name: string; legalName: string; area: string; phones: { label: string; number: string }[]; email: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
