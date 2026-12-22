import { data } from '@/data'
import { getQualifications } from '@/data/school'
import type { MenuItem, MenuLink } from './SiteMenu'

type Entry = MenuLink & { children?: (MenuLink & { from?: 'qualifications'; all?: string })[] }

/**
 * The menu tree from content/globals/header.json, for the header and the footer.
 * A child with `"from": "qualifications"` becomes a small group: the list page, then
 * one link for each file in content/qualifications/.
 */
export const getMenu = async (): Promise<{ items: MenuItem[]; cta: MenuLink }> => {
  const header = (await data.findGlobal({ slug: 'header' })) as unknown as {
    menu: Entry[]
    cta: MenuLink
  }
  const qualifications = (await getQualifications()).map((q) => ({
    label: q.name,
    href: `/calificari/${q.slug}`,
  }))
  return {
    cta: header.cta,
    items: header.menu.map(({ children, ...item }) =>
      children
        ? {
            label: item.label,
            children: children.map((c) =>
              c.from
                ? { label: c.label, children: [{ label: c.all!, href: c.href }, ...qualifications] }
                : { label: c.label, href: c.href },
            ),
          }
        : { label: item.label, href: item.href },
    ),
  }
}
