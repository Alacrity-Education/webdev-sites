import type { MenuItem } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/frpsc.md. */
export type Img = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  focus?: string
}
export type LinkItem = { label: string; href: string }

/** One line of the competition calendar: content/competitions/*.json, one file per year. */
export type Competition = {
  /** ISO dates, so the list can be sorted. */
  start: string
  end: string
  discipline: string
  stage: string
  place: string
  note?: string
  source: string
}
export const getCompetitions = async (): Promise<Competition[]> => {
  const res = await data.find({ collection: 'competitions' as 'pages', pagination: false, limit: 0 })
  return (res.docs as unknown as { events: Competition[] }[])
    .flatMap((d) => d.events)
    .sort((a, b) => b.start.localeCompare(a.start))
}

/** content/registers/*.json: lists that are too long for a page file. */
export type Club = { name: string; town: string; county: string }
export const getClubs = async (): Promise<Club[]> => {
  const doc = (await data.findByID({ collection: 'registers' as 'pages', id: 1 })) as unknown as { clubs: Club[] }
  return doc.clubs
}

const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu and the footer. */
export const getHeader = () => getGlobal<{ items: MenuItem[] }>('header')
export type FooterDoc = {
  contact: {
    address: string[]
    mobile: string
    mobileHref: string
    phone: string
    phoneHref: string
    fax: string
    email: string
    map: LinkItem
  }
  disclaimer: { text: string; label: string; href: string }
}
export const getFooter = () => getGlobal<FooterDoc>('footer')
