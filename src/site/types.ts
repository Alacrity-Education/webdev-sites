import type { Hours } from './dates'
import type { MenuItem } from './SiteMenu'

export type Img = { id: number; url: string; alt: string; width: number; height: number; position?: string }
export type LinkItem = { label: string; href: string; note?: string }
/** One dated line. */
export type Row = { when: string; title: string; text?: string; href?: string }

export type Hero = {
  type?: 'home'
  title: string
  group?: string
  lead?: string
  image?: Img
  caption?: string
  links?: LinkItem[]
}

/** Blocks from `office` down draw facts of the branch, read from content/globals/filiala.json. */
export type Block = { heading?: string; anchor?: string; tint?: boolean } & (
  | { blockType: 'prose'; body: string[]; image?: Img; caption?: string; links?: LinkItem[] }
  | { blockType: 'list'; intro?: string; items: string[]; ordered?: boolean; columns?: boolean; note?: string; links?: LinkItem[] }
  | { blockType: 'tasks'; intro?: string; items: { title: string; text: string; href: string }[] }
  | { blockType: 'rows'; intro?: string; items: Row[]; links?: LinkItem[] }
  | { blockType: 'links'; intro?: string; items: LinkItem[]; columns?: boolean; more?: { label: string; items: LinkItem[] } }
  | { blockType: 'table'; intro?: string; head: string[]; rows: string[][]; note?: string }
  | { blockType: 'gallery'; items: { image: Img; caption: string }[] }
  /** A table from norme.json; `branch` says in a sentence what this branch itself publishes. */
  | { blockType: 'national'; table: 'dues' | 'fees' | 'insurance'; branch?: string }
  | { blockType: 'missing'; body: string }
  | { blockType: 'office' }
  | { blockType: 'avizFacts' }
  | { blockType: 'avizGroups' }
  | { blockType: 'accounts'; intro?: string }
  | { blockType: 'notices'; state: 'current' | 'past'; intro?: string; links?: LinkItem[]; limit?: number }
  | { blockType: 'exam' }
  | { blockType: 'council' }
  | { blockType: 'jobs' }
  | { blockType: 'forms'; intro?: string }
)

export type PageDoc = {
  id: number
  slug: string
  title: string
  hero: Hero
  layout: Block[]
  meta: { title: string; description: string }
}

export type Notice = {
  /** YYYY-MM-DD, as published. */
  date: string
  title: string
  text: string
  /** Last day on which the notice still helps. Without it the notice stays among the current ones. */
  validUntil?: string
  links?: LinkItem[]
}

/** content/globals/filiala.json: everything that belongs to this branch and not to the national order. */
export type Branch = {
  /** content/globals/norme.json: national sums, identical on every branch site. */
  norme: Record<'dues' | 'fees' | 'insurance', { intro?: string; head: string[]; rows: string[][]; note: string }>
  name: string
  shortName: string
  county: string
  city: string
  official: string
  officialLabel: string
  /** The day the official pages were read. */
  checked: string
  contact: { address: string; phone: string; phoneHref: string; mobile: string; mobileHref: string; email: string; emailReattest: string; cif: string; map: string; president: string }
  hours: Hours
  /** Until when documents are received, inside the public hours. */
  documentHours: Hours
  accounts: { use: string; iban: string; details: string; source: string }[]
  aviz: {
    year: number
    facts: [string, string][]
    groups: { id: string; title: string; text: string; items: string[]; note?: string }[]
  }
  exam: { heading: string; intro: string; rows: Row[]; links: LinkItem[] }
  leadership: { election: string; rolesTitle: string; roles: [string, string][]; council: string[]; source: string }
  forms: Record<string, LinkItem>
  notices: Notice[]
  jobs: { intro: string; rows: Row[]; source: string }
}
export type Nav = { items: MenuItem[]; cta: { label: string; href: string } }
