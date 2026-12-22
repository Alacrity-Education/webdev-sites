import { getGlobal } from '@/data/site'

type Entry = { label: string; en: string; href: string; enHref?: string }
type Item = Omit<Entry, 'href'> & { href?: string; links?: Entry[] }

/** `ro`: the target is a Romanian page, shown from an English one. */
export type NavLink = { label: string; href: string; ro: boolean }
export type NavItem = { label: string; link?: NavLink; links?: NavLink[] }

/** The one menu tree (content/globals/header.json), used by the header and the footer in both languages. */
export const getNav = async (lang: 'ro' | 'en'): Promise<NavItem[]> => {
  const { nav } = await getGlobal<{ nav: Item[] }>('header')
  const en = lang === 'en'
  const link = (e: Entry): NavLink => {
    const href = (en && e.enHref) || e.href
    return { label: en ? e.en : e.label, href, ro: en && !href.startsWith('/en') }
  }
  return nav.map((i) => ({
    label: en ? i.en : i.label,
    link: i.href ? link({ ...i, href: i.href }) : undefined,
    links: i.links?.map(link),
  }))
}
