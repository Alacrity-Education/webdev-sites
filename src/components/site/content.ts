import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/casaromaneasca.md. */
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
export const getHeader = () => getGlobal<{ items: MenuItem[]; cta: MenuLink }>('header')

export type Phone = { number: string; href: string; use: string }
export type FooterDoc = {
  contact: {
    address: string[]
    guesthouse: string
    reception: Phone
    restaurant: Phone
    groups: Phone
    email: string
    form: string
    maps: LinkItem[]
    social: LinkItem[]
    company: string[]
    iban: string
    bank: string
  }
  links: LinkItem[]
  disclaimer: { text: string; label: string; href: string }
}
/** footer.json: phones, addresses and company data, written once for the whole site. */
export const getFooter = () => getGlobal<FooterDoc>('footer')

export type Row = (string | number)[]
export type Place = { name: string; class?: string; rows: Row[]; pdf?: string }
export type Period = { from: string; to: string; columns: string[]; places: Place[] }
export type Package = {
  id: string
  title: string
  from: string
  to: string
  payBy: string
  nights: string
  summary: string
  lowest: string
  places: Place[]
  includes: string[]
  conditions: string[]
  pdf: string
}
export type Prices = {
  checked: string
  rooms: Period
  pool: { columns: string[]; rows: Row[] }
  stays: Period & { pdfs: LinkItem[] }
  packages: Package[]
}
/** tarife.json: every price and its validity, written once and shown on several pages. */
export const getPrices = () => getGlobal<Prices>('tarife')
