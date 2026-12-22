import type { MenuItem } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/monteoru.md. */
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

export type Unit = { key: string; name: string; use: string; phones: string[]; email: string; address: string }
export type FooterDoc = {
  address: string[]
  email: string
  units: Unit[]
  documents: LinkItem[]
  disclaimer: { text: string; label: string; href: string }
}
/** footer.json: phones, e-mails and addresses, written once for the whole site. */
export const getFooter = () => getGlobal<FooterDoc>('footer')

/** "0238 751 060" -> "tel:+40238751060" */
export const tel = (n: string) => `tel:+4${n.replace(/\D/g, '')}`
