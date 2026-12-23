export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; /** Front page only: the flow chart of services. */ chart?: Chart }
export type Chart = { root: string; groups: { label: string; href: string; items: string[] }[] }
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
  city: string
  official: { url: string; label: string }
  /** The first one is also shown in the header. */
  phones: { number: string; what: string }[]
  fax: string
  address: { street: string; town: string }
}

/** content/globals/portfolio.json: the projects, by funding programme and call. The front page counts them from here. */
export type Portfolio = { programmes: Programme[] }
export type Programme = {
  id: string
  title: string
  /** The programme's full name. */
  full: string
  calls: { year: number; projects: { firm: string; title: string; no: number }[] }[]
}

/** content/media/*.json */
export type Media = { id: number; alt: string; url: string; width: number; height: number }
