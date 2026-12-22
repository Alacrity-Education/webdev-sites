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
  /** Shown as a label, for example on a closed exam session. */
  status?: string
  tags: string[]
  order: number
}
export type Doc = { title: string; href: string; meta?: string; status?: string }
export type Board = { title: string; people: { role: string; names: string[]; phone?: string }[] }
export type Lawyer = { name: string; town: string; since?: string; phones?: string[] }
/** content/globals/lawyers.json: the bar's registers. */
export type Registers = Record<'definitivi' | 'stagiari' | 'suspendati' | 'incompatibili', Lawyer[]>
/** content/globals/bar.json: every fact that belongs to this bar and not to another one. */
export type Bar = {
  name: string
  nameOf: string
  official: string
  officialLabel: string
  checked: string
  city: string
  contact: { address: string; map: string; phone: string; phoneHref: string; email: string }
  council: Board
  insurance: Board
  coordinators: Board
  duty: { from: string; to: string; period: string; archive: string; lists: Doc[] }
  news: News[]
}
