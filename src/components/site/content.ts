import type { MenuItem } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. */
export type LinkItem = { label: string; href: string }
export type Labelled = { label: string; number: string }

export type County = 'Argeș' | 'Vâlcea'
/** content/courts: the ten courts, their contact details and localities. */
export type Court = {
  id: number
  slug: string
  name: string
  county: County
  address: string
  phones: Labelled[]
  towns: string[]
  communes: string[]
}
/** content/executors: the Chamber's tables, in their order. `status` is set when an entry carries a mention. */
export type Executor = {
  id: number
  slug: string
  name: string
  courts: string[]
  address: string
  phones: Labelled[]
  emails: string[]
  status?: 'Încetat' | 'Suspendat'
  note?: string
}
export type Person = { name: string; role: string; note?: string }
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
export const getHeader = () => getGlobal<{ items: MenuItem[] }>('header')
export type FooterDoc = {
  contact: {
    address: string[]
    phones: Labelled[]
    emails: { address: string }[]
    map: LinkItem
  }
  disclaimer: { text: string; label: string; href: string }
}
export const getFooter = () => getGlobal<FooterDoc>('footer')
