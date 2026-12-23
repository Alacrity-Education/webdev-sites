export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[] }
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
  official: { url: string; label: string }
  /** One number in each field. */
  contact: { phone: string; mobile: string; email: string }
  address: string[]
  /** `days` only where the laboratory publishes them. */
  hours: { label: string; time: string; days?: string }[]
  /** Middle of the map the laboratory shows on its contact page, not the exact door. */
  map: { lat: number; lng: number }
  results: Action & { url: string }
  logo: { src: string; width: number; height: number }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
}

/** content/globals/tests.json. `also`: other spellings the search should find. No price: the visitor is asked to call. */
export type Test = { name: string; price?: string; note?: string; also?: string }
export type TestGroup = { id: string; name: string; tests: Test[] }
export type Tests = {
  /** Date of the published price list. */
  list: string
  /** Shown in the search box; must find something. */
  example: string
  /** Names of the tests shown on the front page. */
  shown: string[]
  groups: TestGroup[]
}

/** content/globals/preparation.json: the laboratory's own rules, one entry for each kind of sample. */
export type Preparation = {
  kinds: { id: string; title: string; short: string; parts: { title?: string; text?: string; items?: string[]; steps?: string[] }[] }[]
}
