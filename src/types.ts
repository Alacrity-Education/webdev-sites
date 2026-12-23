export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; note?: string }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** content/globals/pharmacy.json: every fact that belongs to the pharmacy as a whole. */
export type Pharmacy = {
  name: string
  legalName: string
  kind: string
  registration: { label: string; text: string }[]
  address: string[]
  /** As published, one number each; the first is the one in the header. */
  phones: string[]
  fax: string
  email: string
  hours: { days: string; time: string }[]
  /** The product list with prices and stock, on the official website. */
  priceList: string
  official: { url: string; label: string }
  logo: { src: string; light: string; width: number; height: number }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
}
