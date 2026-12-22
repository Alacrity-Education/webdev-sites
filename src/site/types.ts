/** Shapes of the content files. Text fields accept the inline marks handled by
 *  <Rich>: [text](url) and **bold**. */
export type Img = {
  id: number
  url: string
  alt: string
  width: number
  height: number
  focus?: string
  /** Show the whole picture, such as a magazine cover, instead of filling the box. */
  whole?: boolean
  variants?: { url: string; width: number; height: number }[]
}
export type LinkItem = { label: string; href: string; note?: string; external?: boolean }
export type NavGroup = { label: string; children: LinkItem[] }
export type NavItem = { label: string; href?: string; children?: (LinkItem | NavGroup)[] }
export type Nav = { items: NavItem[] }

export type Course = {
  id: number
  order: number
  slug: string
  name: string
  dept: string
  years: number
  /** Source of the duration, where official pages differ. */
  yearsNote?: string
  /** Lei per year. */
  fee: number
  summary: string
  /** What the aptitude test asks for. */
  test?: string
  /** A group course: runs only with 4–6 people. */
  minGroup?: boolean
  /** An individual course the school may choose not to run. */
  solo?: boolean
  /** Only these of the course's instruments are concerned by `solo`. */
  soloNote?: string
  /** Also offered as "asistență artistică", for one semester. */
  assist: boolean
  hours?: string
  next?: { name: string; fee: number; kind: 'tehnici' | 'excelenta' }
  teachers: string[]
  program?: { learn: string; exam?: string }[]
  syllabi: LinkItem[]
  image: Img
  source: string
}
export type EventDoc = {
  id: number
  start: string
  end?: string
  time?: string
  title: string
  place?: string
  text: string
  free?: boolean
  /** Opening hours of an exhibition. */
  hours?: { from: string; to: string; hours: [string, string] }[]
  source: string
}
export type Period = {
  semester: string
  kind: 'curs' | 'vacanta' | 'vara'
  name: string
  from: string
  to: string
}
export type SchoolYear = { year: string; periods: Period[] }
export type Team = { groups: { name: string; people: { name: string; role: string; photo?: string }[] }[] }

export type Block = { blockType: string; [key: string]: unknown }
export type PageDoc = {
  id: number
  slug: string
  title: string
  layout: Block[]
  meta: { title?: string; description: string }
}
