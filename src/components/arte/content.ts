import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/liceuldearteslobozia.md. */
export type Img = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  focus?: string
  /** Smaller copies, only for the pictures kept in public/images. */
  variants?: { url: string; width: number; height: number }[]
}
export type LinkItem = { label: string; href: string; note?: string }
export type NewsDoc = {
  id: number
  /** Day of publication on the official site, YYYY-MM-DD. */
  date: string
  title: string
  text: string
  links?: LinkItem[]
  /** Kept above the dated notices. */
  pinned?: boolean
}
export type Department = { id: number; name: string; people: [name: string, subject: string][] }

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
export const getNews = () => all<NewsDoc>('news', '-date')
export const getTeachers = () => all<Department>('teachers', 'id')

const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu and the footer columns. */
export const getHeader = () => getGlobal<{ items: MenuItem[]; cta: MenuLink }>('header')
export type FooterDoc = {
  contact: { address: string[]; phone: string; phoneHref: string; email: string; map: string }
  hours: [day: string, time: string][]
  disclaimer: { text: string; label: string; href: string }
}
export const getFooter = () => getGlobal<FooterDoc>('footer')
