export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; /** Front page only. */ drawing?: boolean }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** content/globals/firm.json */
export type Firm = {
  name: string
  legal: string
  kind: string
  city: string
  official: { url: string; label: string }
  address: { street: string; town: string }
  phones: { number: string; what: string }[]
  email?: string
  hours?: string
  register?: string
  taxId?: string
  /** What to ask the firm for. Shown as a placeholder until the field above is filled in. */
  missing: { phone: string; email: string; hours: string; taxId: string }
}
