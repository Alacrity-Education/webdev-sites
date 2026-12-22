import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/ucecom.md. */
export type Img = {
  id: number
  alt: string
  url: string
  width: number
  height: number
  focus?: string
}
export type LinkItem = { label: string; href: string }

export type DocItem = { title: string; meta?: string; files: LinkItem[] }
export type Member = {
  id: number
  name: string
  fullName: string
  kind: 'uniune' | 'cooperativa'
  place: string
  county: string
  address: string
  phone: string
  representative: string
}

/** content/associations: the direct members, in the order of the official list. */
export const getMembers = async (): Promise<Member[]> => {
  const res = await data.find({ collection: 'associations' as 'pages', pagination: false, limit: 0, sort: 'id' })
  return res.docs as unknown as Member[]
}

const getGlobal = async <T>(slug: string) =>
  (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu and the footer. */
export const getHeader = () => getGlobal<{ items: MenuItem[] }>('header')
export type FooterDoc = {
  contact: {
    address: string[]
    phone: string
    phoneHref: string
    fax: string
    email: string
    map: LinkItem
    social: MenuLink[]
  }
  disclaimer: { text: string; label: string; href: string }
}
export const getFooter = () => getGlobal<FooterDoc>('footer')
