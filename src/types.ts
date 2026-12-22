export type Media = {
  id: number
  alt: string
  url: string
  width: number
  height: number
}
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; parent?: Action; actions?: Action[]; finishes?: boolean }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** One product card published by the company: a photo with a table of measures under or beside it. */
export type Model = {
  code: string
  url: string
  width: number
  height: number
  /** Where the product is on the card: x, y, width, height in pixels. */
  crop: [number, number, number, number]
  /** The table on the card, in its order. Measures without a value are left out. */
  measures: [string, string][]
  mount?: string
  material?: string
  note?: string
}
export type Catalog = {
  id: string
  title: string
  /** One product, for descriptions: "Buton". */
  one: string
  source: string
  /** Month of the last change of the company's page. */
  updated: string
  legend: { image: Omit<Media, 'id'>; note?: string[]; measures: [string, string][] }
  filter?: { measure: string; label: string }
  models: Model[]
}
export type Finish = { code: string; name: string; image: string; width: number; height: number }
export type Company = {
  name: string
  address: string[]
  place: string
  email: string
  phone: string
  map: string
  facebook: string
  whatsapp: string
  people: { role: string; name: string; phone: string }[]
  checked: string
}
