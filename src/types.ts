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
export type News = {
  id: number
  date: string
  title: string
  href: string
  text?: string
  tags: string[]
  order: number
}
export type Doc = { title: string; href: string; meta?: string }
export type Board = { title: string; people: { role: string; names: string[] }[] }
/** content/globals/bar.json: every fact that belongs to this bar and not to another one. */
export type Bar = {
  name: string
  nameOf: string
  official: string
  officialLabel: string
  checked: string
  about: string
  contact: {
    office: string
    address: string
    map: string
    phone: string
    phoneHref: string
    fax: string
    email: string
    hours: string
  }
  council: Board
  insurance: Board
  city: string
  register: { date: string; dateText: string; docs: Doc[]; old: Doc[] }
  documents: { decisions: Doc[]; accounts: Doc[]; forms: Doc[]; archive: Doc[]; latestDecision: string; accountsYear: string }
  curatorsNote: string
  news: News[]
  duty: { archive: string; area: string; note: string; months: { month: string; lists: Doc[] }[] }
}
