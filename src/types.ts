import type { Hours } from '@/hours/dates'

export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** "tubes": the drawing of test tubes, in the laboratory's colours. Front page only. */
  drawing?: 'tubes'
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

/**
 * One line of a collection point's hours.
 * `time` is what the laboratory publishes when it does not say on which days ("7:30–9:30").
 * `hours` is for laboratories that publish the days too: it adds the week table, the mark for
 * today and "open now". `unknown` lists the rows (0 is Monday) for which nothing is published.
 */
export type Service = { label: string; time?: string; hours?: Hours; unknown?: number[] }
export type Point = {
  id: string
  name: string
  address: string[]
  phone: string
  /** Everything done at this point, in the order it should be read. */
  services: Service[]
  note?: string
  /** The point the laboratory itself marks on its map. */
  lat: number
  lng: number
}

/** content/globals/lab.json: every fact that belongs to the laboratory as a whole. */
export type Lab = {
  name: string
  legalName: string
  kind: string
  city: string
  official: { url: string; label: string; contact: string }
  /** When the official pages were last read. */
  checked: string
  contact: { phone: string; tel: string; email: string }
  results: { url: string; label: string }
  logo: { src: string; light: string; width: number; height: number }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
  points: Point[]
}

/** content/globals/tests.json */
export type Test = { name: string; note?: string; price?: string }
export type TestGroup = { id: string; name: string; tests: Test[] }
export type Tests = {
  source: string
  intro: string
  /** Shown in the search box; must find something. */
  example: string
  footnote?: string
  /** Date of the published price list; leave out when no prices are published. */
  pricesFrom?: string
  noPrices?: string
  groups: TestGroup[]
}

/** content/globals/equipment.json: one entry for each department. */
export type Equipment = Record<string, { source: string; groups: { name?: string; items: { name: string; text: string }[] }[] }>

/** content/globals/staff.json: one entry for each department. */
export type Staff = Record<string, { source: string; people: { name: string; role?: string }[]; note?: string }>

/** content/globals/accreditation.json */
export type Accreditation = {
  source: string
  facts: { label: string; text: string }[]
  documents: { label: string; href: string; image: Media }[]
}

/** content/globals/preparation.json: only rules the laboratory publishes. No rules: the page asks visitors to call. */
export type Preparation = { source?: string; rules: { title: string; items: string[] }[]; missing: string }

/** content/globals/questionnaires.json */
export type Questionnaire = {
  id: string
  title: string
  text: string
  topics: string[]
  action: Action
}
