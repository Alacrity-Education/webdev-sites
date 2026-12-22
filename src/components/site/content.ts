import type { MenuItem } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/echitatiepoiana.md. */
export type Img = { id: number; alt: string; url: string; width: number; height: number; focus?: string }
export type LinkItem = { label: string; href: string }

const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** header.json feeds the menu and the footer. */
export const getHeader = () => getGlobal<{ items: MenuItem[] }>('header')

export type Phone = { number: string; href: string; use: string }
export type FooterDoc = {
  contact: {
    company: string
    address: string[]
    riding: Phone
    reception: Phone
    stay: Phone
    email: string
    hours: { label: string; value: string }[]
    hoursNote: string
    maps: LinkItem[]
  }
  disclaimer: { text: string; label: string; href: string }
}
/** footer.json: phones, address and hours, written once for the whole site. */
export const getFooter = () => getGlobal<FooterDoc>('footer')

export type Prices = { source: string; rows: { name: string; time: string; price: string }[] }
export const getPrices = () => getGlobal<Prices>('preturi')

export type Programme = {
  invitation: string
  items: { title: string; start: string; end: string; text?: string }[]
}
export const getChristmas = () => getGlobal<Programme>('craciun')
