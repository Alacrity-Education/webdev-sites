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
  /** Smaller copies, only for the pictures kept in public/images. */
  variants?: { url: string; width: number; height: number }[]
}
export type LinkItem = { label: string; href: string; note?: string }
/** A paragraph, a "## heading", or a list. */
export type Text = (string | string[])[]
export type Article = {
  id: number
  slug: string
  title: string
  category: string
  date: string
  image?: Img
  summary?: string
  /** Without a body the title leads to `href`: a page here or the official one. */
  body?: Text
  href?: string
  source: string
}

export const getArticles = async () =>
  (
    await data.find({
      collection: 'articles' as 'pages',
      pagination: false,
      limit: 0,
      depth: 2,
      sort: '-date',
    })
  ).docs as unknown as Article[]

const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu and the footer. */
export const getHeader = () => getGlobal<{ items: MenuItem[]; cta: MenuLink }>('header')
export type Contact = {
  secretariat: string
  phone: string
  email: string
  emailCity: string
  emailFestival: string
  facebook: string
  youtube: string
}
export const getFooter = () =>
  getGlobal<{
    contact: Contact
    more: LinkItem[]
    links: LinkItem[]
    disclaimer: { text: string; label: string; href: string }
  }>('footer')
