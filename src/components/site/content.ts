import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/culturaradauti.md. */
export type Img = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  focus?: string
  /** The same picture at other widths, here or on the official website. */
  variants?: { url: string; width: number; height: number }[]
}
export type LinkItem = { label: string; href: string; note?: string }
export type EventDoc = {
  id: number
  slug: string
  title: string
  kind: string
  start: string
  end: string
  time?: string
  place: string
  price?: string
  /** Where tickets are sold; shown until the event ends. */
  tickets?: string
  image: Img | null
  summary: string
  programme?: [string, string][]
  body: string[]
  missing?: string
  source: string
}
export type Contact = {
  address: string
  map: string
  phone: string
  phoneHref: string
  mobile: string
  mobileHref: string
  email: string
  facebook: string
}

/** Newest first. */
export const getEvents = async (): Promise<EventDoc[]> => {
  const res = await data.find({
    collection: 'events' as 'pages',
    pagination: false,
    limit: 0,
    depth: 2,
    sort: '-start',
  })
  return res.docs as unknown as EventDoc[]
}

const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu and the footer columns. */
export const getHeader = () => getGlobal<{ items: MenuItem[]; cta: MenuLink }>('header')
export const getFooter = () =>
  getGlobal<{ contact: Contact; disclaimer: { text: string; label: string; href: string } }>('footer')
