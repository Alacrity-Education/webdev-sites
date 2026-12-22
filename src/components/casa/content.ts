import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/casadeculturanasaud.md. */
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
export type Academician = {
  id: number
  slug: string
  name: string
  field: string
  years: string
  born: string
  died: string | null
  /** Membership of the Romanian Academy. */
  academy: string
  /** School or work in Năsăud. */
  nasaud: string
  image: Img
  body: string[]
  source: string
}
export type EventDoc = {
  id: number
  slug: string
  title: string
  kind: string
  start: string
  end?: string
  time?: string
  /** Shown instead of the date when the source does not give a full one. */
  dateText?: string
  place: string | null
  price?: string
  image: Img | null
  summary: string
  programme?: [string, string][]
  body: string[]
  gallery?: Img[]
  missing?: string
  sources: LinkItem[]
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
/** Ids follow the alphabetical order of the surnames. */
export const getAcademicians = () => all<Academician>('academicieni', 'id')

const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu and the footer columns. */
export const getHeader = () => getGlobal<{ items: MenuItem[]; cta: MenuLink }>('header')
export const getFooter = () =>
  getGlobal<{
    contact: { phone: string; phoneHref: string; email: string; facebook: string }
    links: LinkItem[]
    disclaimer: { text: string; label: string; href: string }
  }>('footer')
