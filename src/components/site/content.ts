import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/galcampiabrailei.md. */

export type LinkItem = { label: string; href: string; note?: string }

export type Img = { id: number; alt: string; url: string; width: number; height: number }

export type Intervention = {
  id: number
  slug: string
  code: string
  /** Short plain name used in lists and headings. */
  name: string
  /** The home page columns it is listed in. */
  audience: ('primarii' | 'afaceri' | 'organizatii')[]
  lead: string
  who: string[]
  whoShort: string
  facts: [string, string][]
  description: string[]
  actions: string[]
  notEligible: string[]
  conditions: string[]
  principles: string[]
  /** The full set of the latest call. The first item is the guide. */
  docs: LinkItem[]
  docsFrom?: string
  /** Sets of earlier calls. */
  olderDocs?: { title: string; items: LinkItem[] }[]
  /** Shown when no call has been held or no documents are published. */
  missing?: string
}

/** One row of the published estimated calendar. */
export type Session = { intervention: string; quarter: string; session?: number; total?: number; closed?: boolean }

export type Call = {
  id: number
  number: string
  /** Slug of the intervention. */
  intervention: string
  from: string
  to: string
  /** The first deadline, when it was extended. */
  extendedFrom?: string
  budget: number
  max: number
  minPoints: number
  submitted?: number
  selected?: number
  value?: number
  outcome?: string
  /** What the association has not published about the result. */
  missing?: string
  docs: LinkItem[]
  reports: { date?: string; label: string; href: string }[]
}

export type News = { id: number; date: string; title: string; text: string; href: string }

const all = async <T>(collection: string, sort = 'id'): Promise<T[]> => {
  const res = await data.find({
    collection: collection as 'pages',
    pagination: false,
    limit: 0,
    depth: 2,
    sort,
  })
  return res.docs as unknown as T[]
}

export const getInterventions = () => all<Intervention>('interventions')
/** Latest deadline first. */
export const getCalls = () => all<Call>('calls', '-to')
export const getNews = () => all<News>('news', '-date')

export const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu, the footer columns and the list beside each page. */
export type HeaderData = { items: MenuItem[]; cta: MenuLink }
export type FooterData = {
  contact: { address: string; phone: string; phoneHref: string; fax: string; email: string }
  funding: { text: string; logos: { image: Img; name: string }[] }
  disclaimer: { text: string; label: string; href: string }
}
/** calendar.json: the newest estimated calendar and the day the official pages were last read. */
export type CalendarData = {
  checked: string
  version: string
  published: string
  source: string
  sessions: Session[]
}

export const euro = (n: number) => `${n.toLocaleString('ro-RO').replace(/\s/g, '.')} euro`
