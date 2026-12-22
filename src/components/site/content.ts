import type { MenuItem } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/transilvaniagolf.md. */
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
export const getHeader = () => getGlobal<{ items: MenuItem[]; cta: LinkItem }>('header')

export type Phone = { number: string; href: string }
export type FooterDoc = {
  contact: { place: string[]; phones: Phone[]; email: string; academyEmail: string; maps: LinkItem[]; social: LinkItem[] }
  disclaimer: { text: string; label: string; href: string }
}
/** footer.json: phones, e-mail and place, written once for the whole site. */
export const getFooter = () => getGlobal<FooterDoc>('footer')
