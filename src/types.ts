export type Media = { id: number; alt: string; url: string; width: number; height: number }
export type Action = { label: string; href: string }
export type Hero = {
  title: string
  lead?: string
  actions?: Action[]
  /** Front page only: the four parts of the logo's diamond: upper left, upper right, lower left, lower right. */
  diamond?: { icon: 'drop' | 'flask' | 'dish' | 'tube'; label: string; href: string }[]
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

/** One activity and its hours, as published. An empty `saturday` means nothing is published for that day. */
export type HoursRow = { label: string; weekdays: string; saturday?: string }
export type Point = { id: string; name: string; town: string; address: string; phone: string; email?: string; note?: string; hours?: HoursRow[] }

/** content/globals/lab.json: every fact that belongs to the laboratory as a whole. The first point is the head office. */
export type Lab = {
  name: string
  legalName: string
  kind: string
  official: { url: string; label: string }
  contact: { phone: string; emails: string[] }
  logo: { src: string; width: number; height: number }
  points: Point[]
}

/** content/globals/tests.json. `also`: other names people search for. */
export type Test = { name: string; also?: string }
export type TestGroup = { id: string; name: string; tests: Test[] }
export type Tests = { source: string; example: string; groups: TestGroup[] }

/** content/globals/profiles.json */
export type Profile = { id: string; name: string; tests: string[] }

/** content/globals/equipment.json */
export type Device = { id: string; name: string; kind: string; maker?: string; text: string[]; image?: Media }

/** content/globals/certificates.json: participation in external quality control, newest first. */
export type CertificateYear = { year: string; items: Action[] }

/** content/globals/questionnaires.json */
export type Questionnaire = { id: string; title: string; topics: string[]; action: Action }
