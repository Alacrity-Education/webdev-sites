import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/fundatiaserafim.md. */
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
  /** Address of the entry on /stiri: /stiri#key */
  key: string
  /** For sorting and for the year heading, YYYY-MM-DD. */
  date: string
  /** The date as shown. */
  when: string
  title: string
  text: string[]
  image?: Img
  /** The post on the official site. */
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
  contact: {
    address: string[]
    phone: string
    phoneHref: string
    phone2: string
    phone2Href: string
    email: string
    socialEmail: string
    president: string
    map: string
  }
  accounts: { currency: string; label: string; iban: string }[]
  bank: { holder: string; name: string; swift: string; cif: string }
  /** Pages that are only in the footer, as on the official site. */
  extra: MenuLink[]
  disclaimer: { text: string; label: string; href: string }
}
export const getFooter = () => getGlobal<FooterDoc>('footer')
