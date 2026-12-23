export type Action = { label: string; href: string }
/** A photo linked from the laboratory's website. */
export type ShownPhoto = { src: string; alt: string; width: number; height: number }
export type Hero = { title: string; lead?: string; actions?: Action[]; /** Links to sections of the page. */ jump?: Action[]; /** Front page only. */ photo?: ShownPhoto; caseNo?: number }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

/** content/globals/company.json */
export type Company = {
  name: string
  kind: string
  city: string
  official: { url: string; label: string; contact: string }
  /** When the official pages were last read. */
  checked: string
  phones: string[]
  email: string
  /** Receives the STL files. */
  sinter: string
  address: { street: string; town: string }
  facebook: string
  map: { lat: number; lng: number }
}

/** content/globals/cases.json: `teeth` only when the official title names them. */
export type Case = {
  n: number
  title: string
  teeth: string[]
  material: ('emax' | 'metal')[]
  photos: { file: string; label?: string }[]
  page: string
}

/** content/globals/offer.json */
export type Offer = {
  file: string
  date: string
  sheet: string
  groups: { title: string; rows: [string, string, string][] }[]
  times: { what: string; when: string; note?: string }[]
}

/** content/globals/diplomas.json */
export type Diplomas = {
  base: string
  groups: { id: string; title: string; items: { file: string; width: number; height: number; title: string; note: string }[] }[]
}
