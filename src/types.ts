import type { Hours } from '@/hours/dates'

export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: a photo beside the title, never shown larger than it is. */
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
  /** Only when this point has its own number; otherwise the laboratory's. */
  phone?: string
  mobile?: string
  /** Everything done at this point, in the order it should be read. */
  services: Service[]
  note?: string
  /** The point the laboratory itself marks on its map. Without it, directions go by address and there is no map. */
  lat?: number
  lng?: number
}

/** `id` lets an audience on the results page point at a service other than the first. */
export type ResultsService = { id?: string; url: string; label: string }

/** content/globals/lab.json: every fact that belongs to the laboratory as a whole. */
export type Lab = {
  name: string
  legalName: string
  kind: string
  city: string
  /** Departments beside the laboratory, for example ["fizioterapie"]. Content marked with one that is not here disappears. */
  departments?: string[]
  /** `form`: the contact page of the official website has a form. */
  official: { url: string; label: string; contact: string; form?: boolean }
  /** When the official pages were last read. */
  checked: string
  /** `phone` as published. The dial form, {{contact.tel}}, is worked out from it in src/data/site.ts. */
  contact: { phone: string; email?: string }
  /** Services where results are read, the main one first. */
  results?: ResultsService[]
  logo: { src: string; light: string; width: number; height: number }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
  points: Point[]
}

/** content/globals/tests.json */
export type Test = { name: string; note?: string; price?: string; /** How long the result takes. */ time?: string }
export type TestGroup = { id: string; name: string; tests: Test[] }
export type Tests = {
  source: string
  /** Shown in the search box; must find something. */
  example?: string
  footnote?: string
  /** Date of the published price list; leave out when no prices are published. */
  pricesFrom?: string
  noPrices?: string
  groups: TestGroup[]
}

/** content/globals/equipment.json: one entry for each department. */
export type Equipment = Record<string, { source: string; groups: { name?: string; items: { name: string; text?: string }[] }[] }>

/** content/globals/staff.json: one entry for each department. */
export type Staff = Record<string, { source: string; people: { name: string; role?: string }[]; note?: string }>

/** content/globals/accreditation.json */
export type Accreditation = {
  source: string
  facts: { label: string; text: string }[]
  documents: { label: string; href: string; image: Media }[]
}

/** content/globals/practices.json: the medical practices, as the official page lists them. */
export type Practices = {
  source: string
  items: { id: string; title: string; people?: { name: string; role?: string }[]; phone?: string; time?: string; note?: string }[]
}

/** content/globals/preparation.json and sampling.json: only rules the laboratory publishes. No rules: the page asks visitors to call. */
export type Preparation = { source?: string; rules?: { title: string; items: string[] }[]; missing?: string }

/** content/globals/questionnaires.json */
export type Questionnaire = {
  id: string
  title: string
  text: string
  topics?: string[]
  action: Action
}
