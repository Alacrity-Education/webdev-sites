import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/casadeculturafagaras.md. */
export type Img = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  focus?: string
  /** Smaller copies, only for the photos kept in public/images. */
  variants?: { url: string; width: number; height: number }[]
}
export type LinkItem = { label: string; href: string; note?: string }
export type Person = { id: number; name: string; role: string; image: Img }
export type EventDoc = {
  id: number
  slug: string
  title: string
  kind: string
  /** Shown on /tara-fagarasului too. */
  tara?: boolean
  start: string
  end?: string
  time?: string
  place: string | null
  price?: string
  image: Img | null
  summary: string
  programme?: [string, string][]
  body: string[]
  source: string
}

const all = async <T>(collection: string, sort: string): Promise<T[]> => {
  const res = await data.find({
    collection: collection as 'pages',
    pagination: false,
    limit: 0,
    depth: 2,
    sort,
  })
  return res.docs as unknown as T[]
}
export const getEvents = () => all<EventDoc>('events', '-start')
export const getPeople = () => all<Person>('people', 'id')

const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu and the footer columns. */
export const getHeader = () => getGlobal<{ items: MenuItem[]; cta: MenuLink }>('header')
export const getFooter = () =>
  getGlobal<{
    contact: { phone: string; phoneHref: string; email: string; facebook: string; youtube: string }
    partners: LinkItem[]
    disclaimer: { text: string; label: string; href: string }
  }>('footer')
