import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. */
export type Img = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  focus?: string
  variants?: { url: string; width: number }[]
}
export type LinkItem = { label: string; href: string }
export type Labelled = { label: string; number: string }

/** content/courts: the ten courts, their localities and the place of the label on public/harta.svg. */
export type Court = {
  id: number
  slug: string
  name: string
  county: 'Mureș' | 'Harghita'
  towns: string[]
  communes: string[]
}
/** content/executors: bailiffs in office, in the order of the official list. */
export type Executor = {
  id: number
  slug: string
  name: string
  court: string
  office?: string
  address: string
  phones: Labelled[]
  emails: string[]
  site?: LinkItem
  photo: Img
}
export type Person = { name: string; role?: string; email: string; phone?: string; photo?: Img; note?: string }
export type BoardGroup = { id: number; key: string; title: string; people: Person[] }

// Always sorted: the default order is newest first.
const all = async <T>(collection: string): Promise<T[]> => {
  const res = await data.find({ collection: collection as 'pages', pagination: false, limit: 0, depth: 2, sort: 'id' })
  return res.docs as unknown as T[]
}
export const getCourts = () => all<Court>('courts')
export const getExecutors = () => all<Executor>('executors')
export const getBoard = () => all<BoardGroup>('board')

const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu and the footer. */
export const getHeader = () => getGlobal<{ items: MenuItem[]; cta: MenuLink }>('header')
export type FooterDoc = {
  contact: {
    address: string[]
    phones: Labelled[]
    emails: { label: string; address: string }[]
    map: LinkItem
  }
  disclaimer: { text: string; label: string; href: string }
}
export const getFooter = () => getGlobal<FooterDoc>('footer')

export const tel = (n: string) => `tel:+4${n.replace(/ /g, '')}`
