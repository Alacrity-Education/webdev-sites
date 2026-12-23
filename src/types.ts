export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; art?: string; actions?: Action[] }
export type Contact = {
  name: string
  slogan: string
  phone: { label: string; href: string }
  email: string
}
export type Range = { title: string; art: string; text: string; list: string[]; link: Action }
/** `missing`: the company's own site does not publish it. */
export type Fact = { label: string; value: string; missing?: boolean }
export type Block = { title?: string; anchor?: string; tone?: 'pale' } & (
  | { blockType: 'ranges'; ranges: Range[]; note: string }
  | { blockType: 'names'; text?: string[]; list: string[]; note?: string }
  | { blockType: 'text'; text: string[]; actions?: Action[]; placeholder?: string }
  | { blockType: 'facts'; items: Fact[] }
  | { blockType: 'reach' | 'band' }
)
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}
