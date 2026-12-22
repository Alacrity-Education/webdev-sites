/** Shapes of this site's files in content/. Every text exists in Romanian and in English. */
export type Lang = 'ro' | 'en'
export type L<T = string> = Record<Lang, T>

export type Photo = { src: string; title: L }
export type Colour = { name: L; hex: string; photo?: string }
export type PageRef = { id: string; slug: L; title: L }

export type Product = {
  id: string
  order: number
  /** The product's own page: {"$ref": "pages/<id>"}. */
  page: PageRef
  name: L
  short: L
  material: L
  /** Where the page gives different grains for different rocks, each row has a label. */
  grains: { label?: L; values: L }[]
  colours: L
  packing: L<string[]>
  uses: L<string[]>
  notes?: L<string[]>
  delivery?: L
  palette?: { title: L; note: L; colours: Colour[] }
  photos?: { title: L; items: Photo[] }[]
  videos?: { id: string; label: L }[]
  source: string
  /** Colours of the sand strip that stands for the product. */
  strata: string[]
}

export type Block = { blockType: string } & Record<string, unknown>
export type PageDoc = {
  id: string
  slug: L
  title: L
  description: L
  lead?: L
  parent?: PageRef
  strata?: string[]
  layout: Block[]
}
export type Company = {
  name: string
  address: L<string[]>
  gps: string
  mapUrl: string
  phone: string
  phone2: string
  email: string
  emailMarketing: string
  official: string
}
