import type { MenuItem } from '@/components/SiteMenu/SiteMenu'
import { data } from '@/data'

/** Shapes of this site's own files in content/. See .claude/workflows/findings/salisspa.md. */
export type Lang = 'ro' | 'en'
export type Both = Record<Lang, string>

export type Img = {
  id: number
  alt: string
  altEn: string
  url: string
  width: number
  height: number
  focus?: string
  variants?: { url: string; width: number }[]
}
export type LinkItem = { label: string; href: string }

const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug: slug as 'header' })) as unknown as T

/** The menu, once per language. It feeds the header and the footer. */
export const getMenu = (lang: Lang) =>
  getGlobal<{ items: MenuItem[] }>(lang === 'ro' ? 'header' : 'header-en')

export type Hotel = {
  phone: { number: string; href: string }
  email: string
  address: string[]
  map: string
  official: { label: string; href: string }
  social: LinkItem[]
  privacy: { label: Both; href: string }[]
}
/** footer.json: phone, e-mail, address and links, written once for the whole site. */
export const getHotel = () => getGlobal<Hotel>('footer')
