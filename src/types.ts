export type Action = { label: string; href: string }
export type Media = {
  id: number
  alt: string
  caption: string
  url: string
  width: number
  height: number
  /** The same picture at several widths, smallest first. */
  variants?: { url: string; width: number }[]
}
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** The blue band with the dispatch number, as on the sign of the headquarters. */
  call?: boolean
  image?: Media
}
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** content/globals/imagistica.json. `check` marks a figure that looks mistyped on the official page. */
export type PriceRow = { name: string; without: string; with: string; check?: boolean }
export type PriceGroup = { name: string; rows: PriceRow[] }

/** content/globals/firm.json: every fact that belongs to the company as a whole. */
export type Firm = {
  name: string
  company: string
  kind: string
  official: Record<'url' | 'label' | 'contact' | 'transport' | 'imaging' | 'about' | 'facebook', string>
  /** When the official pages were last read. */
  checked: string
  /** Phones as people read them, one in each field. */
  contact: Record<'dispatch' | 'phone' | 'sign' | 'email' | 'email2' | 'tulcea' | 'alexandria', string>
  /** Hours published for phone calls. */
  hours: string
  map: string
  address: { street: string; town: string }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
}
