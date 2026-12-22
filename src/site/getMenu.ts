import header from '../../content/globals/header.json'
import { getLocations, groupsOf } from './data'
import type { MenuItem, MenuLink } from './Menu'

type Entry = MenuLink & {
  overview?: string
  links?: MenuLink[]
  columns?: { title: string; links: MenuLink[] }[]
  from?: string
}

/**
 * Arborele meniului din content/globals/header.json, pentru antet și subsol.
 * `"from": "locations"` adaugă câte o coloană pentru fiecare grupă din content/locations/.
 */
export const getMenu = async (): Promise<MenuItem[]> => {
  const museums = groupsOf(await getLocations()).map(([title, list]) => ({
    title,
    links: list.map((l) => ({ label: l.menuName, href: `/muzee/${l.slug}` })),
  }))
  return (header.menu as Entry[]).map(({ links, columns, from, ...item }) => ({
    ...item,
    columns: from === 'locations' ? [...museums, ...(columns ?? [])] : links && [{ links }],
  }))
}
