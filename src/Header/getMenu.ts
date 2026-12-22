import { data } from '@/data'
import { byGroup, getClasses } from '@/data/school'
import { noBreak } from '@/utilities/noBreak'
import type { MenuItem, MenuLink } from './Menu'

/**
 * The menu tree from content/globals/header.json, for the header and the footer.
 * A group lists its `links` there; `"from": "classes"` fills it with
 * content/classes/, one column per discipline.
 */
export const getMenu = async (): Promise<MenuItem[]> => {
  const header = (await data.findGlobal({ slug: 'header' })) as unknown as {
    menu: (MenuLink & { overview?: string; links?: MenuLink[]; from?: 'classes' })[]
  }
  const classes = byGroup(await getClasses()).map(([title, list]) => ({
    title,
    links: list.map((c) => ({ label: noBreak(c.name), href: `/clase/${c.slug}` })),
  }))
  return header.menu.map(({ links, from, ...item }) => ({
    ...item,
    columns: from === 'classes' ? classes : links && [{ links }],
  }))
}
