import type { PageKey } from '@/i18n'

/** Texts are already in one language here: src/data/site.ts picks it from {"ro": …, "hu": …, "en": …}. */
export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = { title: string; lead?: string; actions?: Action[]; /** Front page only. */ image?: Media }
export type Block = { blockType: string } & Record<string, unknown>
export type Page = {
  id: number
  key: PageKey
  title: string
  hero: Hero
  layout: Block[]
  meta: { title?: string; description: string }
}

export type Point = {
  id: string
  name: string
  /** For example "suspended for now": shown as a label beside the name. */
  status?: string
  address: string[]
  phone?: string
  mobile?: string
  /** Hours in the laboratory's own words. They carry no date, so nothing here works out "open now". */
  hours?: { label: string; time: string }[]
  note?: string
  missing?: string
  /** What the map is asked for. Without it there is no directions button. */
  route?: string
}

/** content/globals/lab.json: every fact that belongs to the laboratory as a whole. */
export type Lab = {
  name: string
  legalName: string
  kind: string
  official: { url: string; label: string; contact: string; results: string }
  /** When the official pages were last read. */
  checked: string
  contact: { phone: string; mobile: string; email: string }
  /** Colours, written as CSS variables on <html>. */
  theme: Record<string, string>
  points: Point[]
}

/** content/globals/tests.json. `name` in Romanian, `hu` and `en` only where the laboratory translates it. */
export type Test = { nr: number; name: string; hu?: string; en?: string; cjas?: true; words?: string }
export type TestGroup = { id: string; name: string; tests: Test[] }
export type Tests = { example: string; groups: TestGroup[] }
