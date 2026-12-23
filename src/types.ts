export type Variant = { url: string; width: number; height: number }
export type Media = Variant & { id: number; alt: string; focus?: string; variants?: Variant[] }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; /** Front page only. */ image?: Media }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** content/globals/company.json: every fact that belongs to the company as a whole. */
export type Company = {
  name: string
  legalName: string
  kind: string
  city: string
  official: { url: string; label: string }
  contact: { phone: string; fax: string; emails: string[] }
  /** Facts the company has not published yet, shown as marked gaps. */
  missing: { label: string; text: string }[]
  logo: { src: string; width: number; height: number }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
}

/** content/globals/destinations.json */
export type Destinations = { year: string; countries: { name: string; hospitals: { city: string; name: string }[] }[] }
