import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/apcpr.md. */
export type Img = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  focus?: string
}
export type LinkItem = { label: string; href: string }
export type NewsDoc = {
  id: number
  /** Address: /stiri/key */
  key: string
  /** YYYY-MM-DD, as listed on the official site. */
  date: string
  /** The date as shown. */
  when: string
  /** "Comunicat de presă", "Buletin"... */
  type: string
  title: string
  excerpt: string
  /** Paragraphs; "## " starts a heading and "- " a list item. */
  text: string[]
  image?: Img
  /** The same item on the official site. */
  source: string
}

export const getNews = async (): Promise<NewsDoc[]> => {
  const res = await data.find({
    collection: 'news' as 'pages',
    pagination: false,
    limit: 0,
    depth: 2,
    sort: '-date',
  })
  return res.docs as unknown as NewsDoc[]
}

const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu and the footer. */
export const getHeader = () => getGlobal<{ items: MenuItem[]; cta: MenuLink }>('header')
export type FooterDoc = {
  address: string[]
  email: string
  social: LinkItem[]
  extra: MenuLink[]
  disclaimer: { text: string; label: string; href: string }
}
export const getFooter = () => getGlobal<FooterDoc>('footer')
