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
  motto: string
  official: { url: string; label: string }
  logo: Media
  phone: string
  email: string
  /** `map`: what the map search is asked for. */
  address: { street: string; town: string; map: string }
  /** The firm's own booking page and request form. */
  meeting: string
  form: string
}

/** content/media/*.json. `variants`: our own smaller copies. */
export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  variants?: { url: string; width: number; height: number }[]
}
