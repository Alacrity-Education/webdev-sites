/** Shapes of the content files. Text fields accept the inline marks handled by
 *  <Rich>: [text](url), **bold**, {{placeholder}}. */
import type { DayHours } from './dates'

export type Img = { id: number; url: string; alt: string; width: number; height: number }
export type LinkItem = { label: string; href: string }

/** content/sections: a hall or lending section. `floor` is missing where the library
 *  does not publish it; `hours` are Monday to Friday. */
export type Section = {
  id: number
  order: number
  slug: string
  name: string
  /** The section's administrative name, when the hall has a name of its own. */
  alt?: string
  floor?: string
  short: string
  body: string[]
  hours?: [string, string]
  /** Set when the library prints the hours without days. */
  noDays?: boolean
  phone?: string
  ext?: string
  people?: string[]
}

/** content/events. `end` only when the library published one. */
export type EventDoc = {
  id: number
  slug: string
  title: string
  kind: string
  start: string
  end?: string
  when: string
  place?: string
  excerpt: string
  body: string[]
  image?: Img
  source: string
}

/** content/notices: temporary opening hours, hidden in the browser after the last day. */
export type Period = { from: string; to: string; hours: DayHours }
export type Notice = {
  id: number
  title: string
  periods: Period[]
  note: string
  source: string
}

export type Block = { blockType: string; [key: string]: unknown }
export type PageDoc = {
  id: number
  slug: string
  title: string
  layout: Block[]
  meta: { title?: string; description: string }
}

/** content/globals/header.json. A group's `href` is where the footer sends its title. */
export type NavGroup = { label: string; href: string; children: LinkItem[] }
export type NavItem = { label: string; href?: string; children?: (LinkItem | NavGroup)[] }
export type Nav = { items: NavItem[]; cta: LinkItem }
export type FooterDoc = { links: LinkItem[] }
