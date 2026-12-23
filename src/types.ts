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
  official: { url: string; label: string; contact: string }
  /** When the official pages were last read. */
  checked: string
  /** The first one is also shown in the header. */
  phones: { number: string; what: string }[]
  email: string
  address: { street: string; town: string }
  register: string
  taxId: string
}

/** content/media/*.json */
export type Media = { id: number; alt: string; url: string; width: number; height: number }
