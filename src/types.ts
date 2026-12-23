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
  city: string
  official: { url: string; label: string }
  /** Published for all four counters. */
  phone: string
  email: string
}

/** content/globals/counters.json */
export type Counter = {
  id: string
  name: string
  place: string
  services: string[]
  hours: [days: string, time: string][]
  phones: string[]
  map: Action
}
export type Counters = { note: string; items: Counter[] }

/** content/globals/prices.json: copies of published lists. The dates are shown in the headings. */
export type Prices = {
  exchange: { date: string; rows: { code: string; name: string; buy: string; sell: string }[] }
  gold: { date: string; rows: { carat: string; price: string }[] }
}
