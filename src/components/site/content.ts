import type { MenuItem } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/aschiuta.md. */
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

const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu and the footer. */
export const getHeader = () => getGlobal<{ items: MenuItem[] }>('header')

export type Phone = { number: string; href: string; use: string }
export type FooterDoc = {
  contact: { place: string[]; phone: Phone; mobile: Phone; email: string; emailManager: string; maps: LinkItem[] }
  disclaimer: { text: string; label: string; href: string }
}
/** footer.json: phones, e-mail and place, written once for the whole site. */
export const getFooter = () => getGlobal<FooterDoc>('footer')
