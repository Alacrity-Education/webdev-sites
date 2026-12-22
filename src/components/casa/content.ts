import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/culturahusi.md. */
export type Img = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  focus?: string
  /** The same photo in several widths, smallest first. */
  variants?: { url: string; width: number; height: number }[]
}
export type LinkItem = { label: string; href: string }
export type EventDoc = {
  id: number
  slug: string
  title: string
  start: string
  end?: string
  place: string
  price?: string
  image: Img | null
  summary: string
  /** [day, "19:00 First item; second item"] */
  programme: [string, string][]
  body: string[]
  source: string
}
export type Place = {
  name: string
  address: string
  hours: string[]
  phone: string
  phoneHref: string
  phoneNote?: string
  email: string
  map: string
}

export const getEvents = async () => {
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
/** footer.json also holds the two places' addresses, hours and phones. */
export const getFooter = () =>
  getGlobal<{
    house: Place
    cinema: Place & { programme: string }
    links: LinkItem[]
    disclaimer: { text: string; label: string; href: string }
  }>('footer')
