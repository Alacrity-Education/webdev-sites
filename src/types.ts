export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  /** A drawing from public/, beside the title on the home page. */
  drawing?: string
  actions?: Action[]
}
export type Company = { name: string; legalName: string; town: string; phones: string[]; email: string; form: string }
/** The firm's ten services, in its own order. `icon` is a drawing in public/servicii.svg. */
export type ServiceGroups = { groups: { title: string; items: { label: string; note?: string; icon: string }[] }[] }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
