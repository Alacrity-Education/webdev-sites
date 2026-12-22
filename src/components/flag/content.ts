import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/flagsud.md. */

/** The day the official pages were last compared with this site. */
export const CHECKED = '2026-12-22'

export type LinkItem = { label: string; href: string; note?: string }

export type Img = { id: number; alt: string; url: string; width: number; height: number }

/** Dates are YYYY-MM-DD, hours HH:MM, both Romanian time. */
export type CallPart = {
  measure: 1 | 2 | 3
  to: string
  toHour?: string
  /** The first deadline, when it was extended. */
  initial?: string
  lei?: string
  euro: string
}

export type Selected = {
  measure: 1 | 2 | 3
  applicant: string
  project?: string
  eligible: string
  aid: string
  points: number
}

export type Call = {
  id: number
  session: number
  from: string
  fromHour: string
  parts: CallPart[]
  note?: string
  docs: LinkItem[]
  selected: Selected[]
  selectedDate: string
  selectedNote?: string
  reports: (LinkItem & { date?: string })[]
}

export const MEASURES = {
  1: 'Sprijinirea activităților de pescuit și diversificarea acestora',
  2: 'Promovarea valorilor socio-culturale',
  3: 'Sporirea valorii adăugate a produselor pescărești',
} as const

/** Newest first. */
export const getCalls = async (): Promise<Call[]> => {
  const res = await data.find({
    collection: 'calls' as 'pages',
    pagination: false,
    limit: 0,
    depth: 1,
    sort: '-session',
  })
  return res.docs as unknown as Call[]
}

export const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu, the footer columns and the list beside each page. */
export type HeaderData = { items: MenuItem[]; cta: MenuLink }
export type FooterData = {
  contact: {
    address: string
    phone: string
    phoneHref: string
    mobile: string
    mobileHref: string
    fax: string
    email: string
  }
  funding: { text: string; strip: Img }
  disclaimer: { text: string; label: string; href: string }
}
