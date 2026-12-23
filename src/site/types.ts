import type { Hours } from './dates'
import type { MenuItem } from './SiteMenu'

export type Img = { id: number; url: string; alt: string; width: number; height: number; position?: string; smaller?: { url: string; width: number }[] }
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
  /** A table from norme.json; `branch` says in a sentence what this branch itself publishes. */
  | { blockType: 'national'; table: 'dues' | 'fees' | 'insurance'; branch?: string }
  | { blockType: 'missing'; body: string }
  | { blockType: 'office' }
  | { blockType: 'avizFacts' }
  | { blockType: 'avizGroups' }
  | { blockType: 'fees' }
  | { blockType: 'accounts'; intro?: string }
  | { blockType: 'notices'; state: 'current' | 'past'; intro?: string; links?: LinkItem[] }
  | { blockType: 'exam' }
  | { blockType: 'people'; items: { image: Img; name: string; role: string }[] }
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

export type ServiceHours = { label: string; hours: Hours; source: string }
export type Unconfirmed = { from: string; to: string; title: string; text: string }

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
  contact: { address: string; phone: string; phoneHref: string; email: string; map: string; cui: string; president: string }
  /** The branch publishes different hours for different services. The first entry is the general one. */
  hours: ServiceHours[]
  /** Days for which no schedule was announced: the visitor is asked to call. */
  unconfirmed: Unconfirmed
  accounts: { bank: string; iban: string; source?: string }[]
  fees: { rows: string[][] }
  aviz: {
    year: number
    facts: [string, string][]
    groups: { id: string; title: string; text: string; items: string[]; note?: string }[]
  }
  exam: { intro: string; rows: Row[]; links: LinkItem[] }
  forms: Record<string, LinkItem>
  notices: Notice[]
}
export type Nav = { items: MenuItem[]; cta: { label: string; href: string } }
