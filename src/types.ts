import type { Hours } from '@/hours/dates'

export type Action = { label: string; href: string }
/** `drawing`: front page only, the microscope of the logo on a red arc. */
export type Hero = { title: string; lead?: string; actions?: Action[]; drawing?: boolean }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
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
  /** `phone` as published. The dial form, {{contact.tel}}, is worked out from it in src/data/site.ts. */
  contact: { phone: string; email: string }
  /** The laboratory's own service with the results. This site only links to it. */
  results: { url: string; host: string }
  logo: { src: string; light: string; width: number; height: number }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
  address: string[]
  /** The address as the map on the official contact page writes it. */
  mapQuery: string
  /** Hours for taking samples. The working hours are on the contact page: two versions are published. */
  collection: Hours
  accreditation: string
}

/** content/globals/tests.json */
export type Test = { name: string; note?: string; price?: string }
export type TestGroup = { id: string; name: string; tests: Test[] }
export type Tests = { source: string; example: string; footnote: string; noPrices: string; groups: TestGroup[] }

/** content/globals/accreditation.json */
export type Accreditation = { source: string; facts: { label: string; text: string }[]; missing: string }
