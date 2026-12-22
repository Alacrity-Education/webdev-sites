import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/galsiretmoldova.md. */

export type LinkItem = { label: string; href: string; note?: string }

export type Img = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  /** Smaller copies that the organisation's own site already publishes. */
  small?: { url: string; width: number }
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
  needs: string[]
  source: string
  /** Shown when no call has been announced yet. */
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
  max: number
  rate: number
  minPoints: number
  outcome: string
  docs: LinkItem[]
  reports: { date: string; label: string; href: string }[]
}

export type News = {
  id: number
  date: string
  title: string
  text: string
  category: 'animare' | 'intalniri' | 'activitati' | 'instruire' | 'rapoarte' | 'sesiuni' | 'strategie'
  href: string
  docs?: LinkItem[]
  image?: Img
}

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
export const getCalls = () => all<Call>('calls', '-from')
export const getNews = () => all<News>('news', '-date')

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
    email: string
    email2: string
    facebook: string
  }
  funding: { text: string; strip: Img }
  useful: LinkItem[]
  townHalls: LinkItem[]
  disclaimer: { text: string; label: string; href: string }
}

export const euro = (n: number) => `${n.toLocaleString('ro-RO').replace(/\s/g, '.')} euro`
