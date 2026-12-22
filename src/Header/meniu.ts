import type { MenuItem, MenuLink } from '@/components/SiteMenu'
import { getCachedGlobal } from '@/utilities/getGlobals'

/** The menu in content/globals/header.json. The footer repeats its groups. */
export const citesteMeniul = async () =>
  (await getCachedGlobal('header', 1)()) as unknown as {
    items: (Omit<MenuItem, 'children'> & { children?: MenuLink[] })[]
    cta: MenuLink
  }
