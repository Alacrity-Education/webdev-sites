import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/galvaleasiretului.md. */

export type LinkItem = { label: string; href: string; note?: string }

export type Img = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  caption?: string | null
  credit?: string | null
  /** A smaller copy that the organisation's own site already publishes. */
  small?: { url: string; width: number }
  /** Our own resized copies (add-photos.mjs). */
  variants?: { url: string; width: number }[]
}

export type Intervention = {
  id: number
  slug: string
  code: string
  fund: 'FEADR' | 'FSE+'
  /** Short plain name used in lists; `title` is the official one. */
  name: string
  title: string
  total: number
  lead: string
  who: string[]
  whoShort: string
  perProject?: string
  rate?: string
  facts: [string, string][]
  description: string[]
  actions: string[]
  notEligible: string[]
  conditions: string[]
  principles: string[]
  /** Latest applicant's guide and its annexes; `docsFor` says which call they belong to. */
  guide?: string
  annexes?: LinkItem[]
  docsFor?: string
  /** Official pages: the intervention, and its guides. */
  source: string
  guides?: string
  /** Shown when the notice of the next call has not been published. */
  planned?: string
}

export type Call = {
  id: number
  number: string
  /** Slug of the intervention. */
  intervention: string
  title: string
  from: string
  to: string
  extendedFrom?: string
  budget: number
  max?: number
  rate?: number
  minPoints?: number
  outcome?: string
  docs: LinkItem[]
  reports: { date: string; label: string; href: string }[]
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
/** Newest first. */
export const getCalls = () => all<Call>('calls')
export const getNews = () => all<News>('news')

export const callId = (c: Call) => `apel-${c.number.replaceAll('/', '-')}`

/** The day the official pages were last compared with this site. */
export const CHECKED = '2026-12-22'

export const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu, the footer columns and the list beside each page. */
export type HeaderData = { items: MenuItem[]; cta: MenuLink }
export type FooterData = {
  contact: {
    address: string
    phone: string
    phoneHref: string
    email: string
    facebook: string
    workHours: string
    publicHours: string
  }
  funding: { text: string; strip: Img }
  disclaimer: { text: string; label: string; href: string }
}

export const euro = (n: number) => `${n.toLocaleString('ro-RO').replace(/\s/g, '.')} euro`
