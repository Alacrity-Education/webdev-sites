import type { MenuItem, MenuLink } from '@/components/SiteMenu'
import { adresaCerc, cercuri } from '@/site/date'
import { getCachedGlobal } from '@/utilities/getGlobals'

/** The menu in content/globals/header.json. The footer repeats its groups. */
export const citesteMeniul = async () =>
  (await getCachedGlobal('header', 1)()) as unknown as {
    items: (Omit<MenuItem, 'children'> & { children?: MenuLink[] })[]
    cta: MenuLink
  }

/** In the header, each town also lists its clubs, as on the official site. */
export const cuCercuri = (items: Awaited<ReturnType<typeof citesteMeniul>>['items']): MenuItem[] =>
  items.map((item) => ({
    ...item,
    children: item.children?.map((l) => {
      const aici = cercuri.filter((c) => l.href === `/cercuri/${c.loc}`)
      return aici.length ? { ...l, children: aici.map((c) => ({ label: c.nume, href: adresaCerc(c) })) } : l
    }),
  }))
