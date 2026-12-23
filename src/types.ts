import type { Hours } from '@/hours/dates'

export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: a photo beside the title. */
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

/** content/globals/lab.json: every fact that belongs to the firm as a whole. */
export type Lab = {
  name: string
  legalName: string
  kind: string
  official: { url: string; label: string }
  address: string[]
  /** One number in each, as published. */
  contact: { phone: string; mobile: string }
  /** Public page of the results service. */
  results: string
  logo: { src: string; light: string; width: number; height: number }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
  hours: Record<string, Hours>
}

/** content/globals/tests.json. `href`: the explanation on the official website. `also`: other words that find it. */
export type Test = { name: string; href?: string; also?: string }
export type TestGroup = { id: string; name: string; tests: Test[] }
export type Tests = { example: string; groups: TestGroup[] }

/** content/globals/preparation.json */
export type Preparation = { rules: { title: string; items: string[] }[] }

/** content/globals/staff.json */
export type Staff = { people: { role: string; names: string[] }[] }
